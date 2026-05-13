import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  effect,
  EffectRef,
  inject,
  OnDestroy,
  OnInit,
  Signal,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { convertDateToTuiFormat } from '@core/modules/form/handlers/form.handlers';
import { DateFormatProviders } from '@core/modules/providers/date-format.provider';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import {
  FormValidator as AssetsFormValidator,
  FormValueMessage,
  TOverrideErrorsStrategyFn,
} from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { createCompanyCandidate } from '@page/account/handlers';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountViewService } from '@page/account/services/account.view.service';
import { AccountDataFlags } from '@page/account/states/account.data.flags';
import { AccountViewFlags } from '@page/account/states/account.view.flags';
import {
  TAccountAction,
  TAccountActionError,
  TCompanyAsyncValidationProperties,
} from '@page/account/types/account.types';
import { SystemDataService } from '@page/system/services/system.data.service';
import { AccountApiService } from '@store/modules/account/account.api.service';
import { ICompany, ICompanyDetails } from '@store/modules/account/interfaces/ICompany';
import { TCompanyStatus } from '@store/modules/account/types/account.types';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { RootStore } from '@store/store/classes/Store.model';
import { TuiDay } from '@taiga-ui/cdk';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { AccountCompanyImports } from './imports';

@Component({
  selector: 'ng-account-merchant',
  templateUrl: './account-company.component.html',
  styleUrls: ['./account-company.component.scss'],
  imports: AccountCompanyImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    OverrideErrorStrategyProvider,
    DateFormatProviders,
  ],
})
export class AccountMerchantComponent
  implements OnInitActionsListener, OnInitErrorsListener, OnInit, OnDestroy, IDeactivateComponent
{
  private alerts: AlertService = inject(AlertService);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private confirmService: ConfirmService = inject(ConfirmService);
  private dataService: AccountDataService = inject(AccountDataService);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private fb: FormBuilder = inject(FormBuilder);
  private readonly accountApiService: AccountApiService = inject(AccountApiService);
  private systemDataService: SystemDataService = inject(SystemDataService);
  public viewService: AccountViewService = inject(AccountViewService);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  protected form: FormGroup;

  private rootStore: Store<RootStore> = useRootStore();
  protected readonly company: Signal<ICompany> = this.rootStore.company;
  protected readonly maxDate: TuiDay = TuiDay.currentLocal();
  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  private companyDetails: Signal<Partial<ICompanyDetails>> = computed(() => {
    const company: ICompany = this.company();

    return company ? this.getCompanyDetails(company) : null;
  });
  protected warningMessage: Signal<string> = computed(() => {
    const company: ICompany = this.company();

    return company ? this.getWarningMessage(company.companyDetails.status) : null;
  });
  protected readonly isEditable: Signal<boolean> = computed(() => !this.warningMessage());

  private companyDetailsEffect: EffectRef = effect(() => {
    const companyDetails: Partial<ICompanyDetails> = this.companyDetails();

    if (companyDetails) {
      this.updateForm(companyDetails);
    }
  });

  public readonly dataFlags: AccountDataFlags = this.dataService.getFullState('flags');
  public readonly viewFlags: AccountViewFlags = this.viewService.getFullState('flags');

  protected readonly industryTypes: SelectOption[] = getDataFromDB(SharedDB, [
    'industryTypes',
  ]);

  private readonly asyncValidationProperties: TCompanyAsyncValidationProperties =
    this.viewService.getDataFromDB([
      'company',
      'asyncValidationProperties',
    ]);
  private readonly asyncValidation: AsyncValidation<TCompanyAsyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);

  protected countriesSignal: Signal<ICountryV2[]> = toSignal(
    this.accountApiService.getIncorporationCountries(),
  );

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  public deactivateRef$: DeactivateDirective;

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((action: TAccountAction): void => {
        switch (action.type) {
          case 'edit-company': {
            this.afterEditCompany();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((error: TAccountActionError): void => {
        switch (error.type) {
          case 'error-edit-company': {
            this.afterEditCompanyError(error.error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initForm();
    this.getCompanyInfo();
  }

  ngOnDestroy(): void {
    this.viewService.setState('flags', 'isCompanyFormDisabled', true);
  }

  private getCompanyDetails(company: ICompany): Partial<ICompanyDetails> {
    return {
      ...company.companyDetails,
      incorporationDate: convertDateToTuiFormat(
        String(company.companyDetails.incorporationDate ?? ''),
      ),
    };
  }

  private getErrors(field: TCompanyAsyncValidationProperties[number]): Signal<FormValueMessage[]> {
    return this.asyncValidation.getErrorsSignal(field);
  }

  private initForm(): void {
    this.form = this.fb.group({
      name: [
        null,
        [
          Validators.maxLength(80),
          Validators.required,
          AssetsFormValidator.errorByValue(this.getErrors('name')),
        ],
      ],
      registrationNumber: [
        null,
        [
          Validators.maxLength(120),
          Validators.required,
          AssetsFormValidator.errorByValue(this.getErrors('registrationnumber')),
        ],
      ],
      incorporationDate: [null, [Validators.required]],
      countryCode: [null, [Validators.required]],
      industryType: [null, [Validators.required]],
    });

    this.updateForm();
  }

  private updateForm(companyDetails?: Partial<ICompanyDetails>): void {
    this.form?.patchValue(companyDetails || this.companyDetails());
  }

  private getCompanyInfo(): void {
    this.dataService.getCompanyInfo();
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  private afterEditCompany(): void {
    this.asyncValidation.clearErrors();
    this.form.markAsPristine();
    this.alerts.open('Company edited');
    this.viewService.setState('flags', 'isCompanyFormDisabled', true);
    this.systemDataService.getNavTransactionsBalance();
  }

  private afterEditCompanyError(errors: HttpErrorResponse): void {
    this.asyncValidation.initializeErrors(errors, this.form);
  }

  protected get isDisabledDeactivate(): boolean {
    const isEditedMode: boolean = !this.viewFlags.isCompanyFormDisabled;

    const isChangedFormValue: boolean = !this.form.pristine;

    return isEditedMode && isChangedFormValue;
  }

  protected toggleFormState(isDisabled: boolean): void {
    this.viewService.setState('flags', 'isCompanyFormDisabled', isDisabled);

    if (isDisabled) {
      this.updateForm();
      this.form.markAsPristine();
    }
  }

  private getWarningMessage(status: TCompanyStatus): string {
    switch (status) {
      case 'Approved':
        return 'Approved merchants cannot edit or update company details.';
      case 'Blocked':
        return 'Blocked merchants cannot edit or update company details.';
      default:
        return null;
    }
  }

  protected onSave(): void {
    if (this.form.invalid) {
      this.overrideErrorStrategyService.setError();
      updateTreeValidity(this.form);
      scrollToElement('.company .ng-invalid:not(form)');

      return;
    }
    if (this.form.pristine) {
      this.toggleFormState(true);

      return;
    }

    this.dataService.editCompanyInfo(createCompanyCandidate(this.form.getRawValue()));
  }

  protected onEdit(): void {
    this.toggleFormState(false);
  }

  protected async onCancel(): Promise<void> {
    if (!this.form.dirty) {
      this.toggleFormState(true);

      return;
    }

    const confirmation: boolean = await this.confirmService.confirm();

    if (confirmation) {
      this.toggleFormState(true);
    } else {
      this.confirmService.hidePopup();
    }
  }
}
