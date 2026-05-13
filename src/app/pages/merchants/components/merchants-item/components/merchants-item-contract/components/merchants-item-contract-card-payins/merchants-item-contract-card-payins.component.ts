import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { IResponseError } from '@core/api/interfaces/IResponseError';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TAllowStatus, updateTreeValidity } from '@noda-lib/utils/form';
import { ApiHub, GetRequest, PutRequest, useApiHub, usePut } from '@noda-lib/utils/http';
import { State, useState } from '@noda-lib/utils/state';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { ICardPayinsContract } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/ICardPayinsContract';
import { ContractState } from '@page/merchants/components/merchants-item/components/merchants-item-contract/state';
import { TContractUrlOpts } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/api-hub.types';
import { TSettlementFeesAsyncValidationProperties } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';
import { TuiDialogService } from '@taiga-ui/core';
import { catchError, Observable, Observer, of } from 'rxjs';

import { ContractApiHub } from '../../api';
import {
  MerchantsItemContractCardPayinsImports,
  MerchantsItemContractCardPayinsProviders,
} from './imports';

@Component({
  selector: 'ng-merchants-item-contract-card-payins',
  templateUrl: './merchants-item-contract-card-payins.component.html',
  styleUrls: ['./merchants-item-contract-card-payins.component.scss'],
  imports: MerchantsItemContractCardPayinsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: MerchantsItemContractCardPayinsProviders,
})
export class MerchantsItemContractCardPayinsComponent implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private confirmService: ConfirmService = inject(ConfirmService);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );
  private dialogService: TuiDialogService = inject(TuiDialogService);
  private alert: AlertService = inject(AlertService);

  private rootStore: Store<RootStore> = useRootStore();
  protected contractState: State<ContractState> = useState(ContractState, {
    onDestroy: { reset: ['isCardPayinsFormDisabled'] },
  });

  protected merchant: Signal<IMerchant> = this.rootStore.merchant;

  protected readySubformCount: number = 0;
  protected readonly expectedSubformAmount: number = 6;

  protected contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub);
  protected cardPayinsContract$: GetRequest<ICardPayinsContract, TContractUrlOpts> =
    this.contractApiHub.cardPayinsContract$;
  public saveCardPayinsContract$: PutRequest<
    ICardPayinsContract,
    ICardPayinsContract,
    TContractUrlOpts
  > = this.contractApiHub.saveCardPayinsContract$;

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  private readonly asyncValidationProperties: TSettlementFeesAsyncValidationProperties =
    getDataFromDB(MerchantsItemContractDb, [
      'payinsContract',
      'asyncValidationProperties',
    ]);

  protected readonly asyncValidation: AsyncValidation<TSettlementFeesAsyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);

  protected form: FormGroup = this.fb.group({});
  protected changesCommentControl: FormControl = this.fb.control(null, [
    Validators.required,
    Validators.maxLength(250),
  ]);

  private deactivateRef$: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });
  private dialogTemplate: Signal<TemplateRef<unknown>> = viewChild('dialogTemplate');

  ngOnInit(): void {
    this.cardPayinsContract$.send({
      urlOptions: { params: { merchantId: this.merchant().id } },
    });
  }

  private setFormErrorsAndScrollToInvalid(): void {
    this.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
    scrollToElement('.card-payins .ng-invalid:not(form):not(fieldset)');
  }

  private showDialog(): void {
    this.dialogService
      .open(this.dialogTemplate(), {
        label: 'Describe your changes',
        size: 'l',
        required: true,
      })
      .pipe(
        catchError((e: unknown): Observable<boolean> => {
          this.resetChangesCommentControl();

          return of(false);
        }),
      )
      .subscribe();
  }

  protected submit(): void {
    const isDirty: boolean = this.form.dirty;
    const isValid: boolean = this.form.valid;

    switch (true) {
      case isDirty && isValid: {
        this.resetChangesCommentControl();
        this.showDialog();

        break;
      }
      case !isDirty && isValid: {
        this.toggleFormState(true);

        break;
      }
      case !isValid: {
        this.setFormErrorsAndScrollToInvalid();

        break;
      }
      default:
        break;
    }
  }

  protected onDialogSave(observer?: Observer<unknown>): void {
    this.changesCommentControl.markAsTouched();

    if (this.changesCommentControl.invalid) {
      this.overrideErrorStrategyService.setError();
      this.changesCommentControl.updateValueAndValidity();

      return;
    }

    observer.complete();

    this.asyncValidation.clearErrors();

    const formDataWithComment: ICardPayinsContract = {
      ...this.form.value,
      changesComment: this.changesCommentControl.value.trim(),
    };
    const formValue: ICardPayinsContract = this.toModelValue(formDataWithComment);

    this.saveCardPayinsContract$.send(formValue, {
      urlOptions: { params: { merchantId: this.merchant().id } },
      connect: {
        next: (updatedContract: ICardPayinsContract): void =>
          this.afterSaveContract(updatedContract),
        error: (errorResponse: HttpErrorResponse) => this.onSaveContractError(errorResponse),
      },
    });
  }

  private resetChangesCommentControl(): void {
    this.changesCommentControl.reset(null);
    this.overrideErrorStrategyService.resetError();
  }

  protected onDialogClose(observer?: Observer<unknown>): void {
    this.resetChangesCommentControl();
    observer.complete();
  }

  private toModelValue(formValue: ICardPayinsContract): ICardPayinsContract {
    return {
      ...formValue,
      cardPayinsContract: {
        ...formValue.cardPayinsContract,
        billingEmailAddresses: formValue.cardPayinsContract.billingEmailAddresses
          .toString()
          .split(' '),
      },
    };
  }

  private afterSaveContract(updatedContract: ICardPayinsContract): void {
    this.alert.open('The form is saved', 'success', { label: 'Successful' });
    this.cardPayinsContract$.value.set(updatedContract);
    this.toggleFormState(true);
    this.form.markAsPristine();
  }

  private onSaveContractError(errorResponse: HttpErrorResponse): void {
    const isThresholdError: boolean = errorResponse.error.some(
      (error: IResponseError) => error.propertyName === 'settlementFees.thresholds',
    );
    if (isThresholdError) {
      this.alert.open(
        'Your thresholds leave an uncovered range. Add one or more thresholds to make the ranges continuous. You can add thresholds without upper or lower bounds.',
        'error',
        { autoClose: 0 },
      );
    }
  }

  protected onEdit(): void {
    this.toggleFormState(false);
  }

  protected onCancel(): void {
    const isFormDirty: boolean = this.form.dirty;

    if (!isFormDirty) {
      this.toggleFormState(true);

      return;
    }

    this.confirmService.confirm().then((isConfirmed: boolean): void => {
      if (isConfirmed) {
        this.resetForm();
        this.toggleFormState(true);
      }
    });
  }

  private resetForm(): void {
    this.overrideErrorStrategyService.resetError();
    updateTreeValidity(this.form);
    this.form.reset(this.cardPayinsContract$.value());
  }

  protected toggleFormState(isDisabled: boolean): void {
    this.contractState.state.patch({ isCardPayinsFormDisabled: isDisabled });
  }

  protected onChildReady(): void {
    this.readySubformCount++;

    if (this.readySubformCount === this.expectedSubformAmount) {
      this.form.patchValue(this.cardPayinsContract$.value());
      this.toggleFormState(this.cardPayinsContract$.value().hasChanged);
    }
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$()?.canDeactivate();
  }

  private disableSettlementDays(): void {
    const settlementDays: AbstractControl = this.form.get('settlementSettings.settlementDays');
    const frequencyValue: string = this.form.get('settlementSettings.frequency')?.value;

    !frequencyValue && settlementDays?.disable();
  }

  protected onSetDisabledState(state: TAllowStatus): void {
    if (state === 'enabled') {
      this.disableSettlementDays();
    }
  }
}
