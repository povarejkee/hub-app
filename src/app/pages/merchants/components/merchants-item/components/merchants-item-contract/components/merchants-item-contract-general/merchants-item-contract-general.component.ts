import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnInit,
  Signal,
  viewChild,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { nativeElement } from '@noda-lib/utils/handlers';
import { ApiHub, ConnectionRef, useApiHub } from '@noda-lib/utils/http';
import { State, useState } from '@noda-lib/utils/state';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { ContractForm } from '@page/merchants/components/merchants-item/components/merchants-item-contract/classes/ContractForm';
import { ContractService } from '@page/merchants/components/merchants-item/components/merchants-item-contract/services/contract.service';
import { ContractState } from '@page/merchants/components/merchants-item/components/merchants-item-contract/state';
import { IContract } from '@store/modules/contract/interfaces/IContract';
import { Contract } from '@store/modules/contract/models/Contract.model';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemContractImports } from './imports/merchants-item-contract.imports';

@Component({
  selector: 'ng-merchants-item-contract-general',
  templateUrl: './merchants-item-contract-general.component.html',
  styleUrls: ['./merchants-item-contract-general.component.scss'],
  imports: MerchantsItemContractImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractGeneralComponent implements OnInit, IDeactivateComponent {
  private readonly alerts: AlertService = inject(AlertService);
  private readonly contractService: ContractService = inject(ContractService);
  private readonly router: Router = inject(Router);
  private readonly fb: UntypedFormBuilder = inject(UntypedFormBuilder);

  protected contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub, {
    onDestroy: {
      reset: true,
    },
  });

  protected contractState: State<ContractState> = useState(ContractState);

  public saveContractRef: ConnectionRef = this.contractApiHub.saveContract$.connect({
    finalize: (): void => {
      if (!this.contractApiHub.saveContract$.error()) {
        this.afterSaveContract();
      }
    },
    error: (error: HttpErrorResponse): void => this.afterSaveContractError(error),
  });

  protected isSavingContract: Signal<boolean> = this.contractApiHub.saveContract$.loading;

  public form: UntypedFormGroup = this.fb.group({});
  private instances: ContractForm[] = [];

  private rootStore: Store<RootStore> = useRootStore();
  protected merchant: Signal<IMerchant> = this.rootStore.merchant;

  private readonly formRef$: Signal<ElementRef<HTMLFormElement>> = viewChild('formRef');

  private deactivateRef$: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });

  ngOnInit(): void {
    this.contractService.getContract(this.merchant().id);
  }

  private afterSaveContract(): void {
    this.alerts.open('The form is saved');
    this.showConfirmModal(false);
    this.form.markAsPristine();
  }

  // todo обработать также все ошибки в account -> documents
  private afterSaveContractError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.alerts.open(alertText, 'error');
  }

  public get canDeactivateFlag(): boolean {
    return !this.form.pristine;
  }

  public get disabledReset(): boolean {
    return this.isSavingContract() || this.form.pristine;
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$()?.canDeactivate();
  }

  public toPrevPage(): void {
    this.router.navigate([`merchants-list/${this.merchant().id}`]);
  }

  public addControls(contractForm: ContractForm): void {
    const { name, form, component }: ContractForm = contractForm;
    const contract: IContract = this.contractApiHub.getContract$.value();

    component.toFormValue(contract);

    this.instances.push(contractForm);
    this.form.addControl(name, form);
  }

  public save(): void {
    const { invalid, pristine }: UntypedFormGroup = this.form;

    switch (true) {
      case pristine: {
        this.alerts.open('Form has not changed!', 'info');
        break;
      }

      case invalid: {
        this.declineContractSaving();
        break;
      }

      default: {
        this.showConfirmModal(true);
      }
    }
  }

  public saveContract(comment: string): void {
    const candidate: Contract = new Contract();

    this.instances.forEach(({ component }: ContractForm) => {
      component.toModelValue(candidate);
    });

    this.contractService.saveContract(this.merchant().id, candidate, comment);
  }

  public showConfirmModal(value: boolean): void {
    if (!this.isSavingContract()) {
      this.contractState.state.patch({ isShowConfirmModal: value });
    }
  }

  public reset(): void {
    const modelValue: IContract = this.contractApiHub.getContract$.value();

    this.instances.forEach(({ component }: ContractForm) => {
      if ('resetThresholds' in component) {
        component.resetThresholds();
      }

      component.toFormValue(modelValue);
    });

    this.contractState.state.patch({ formsErrorStrategy: 'pristine' });
    this.form.markAsPristine();
  }

  private scrollToErrorControl(): void {
    const form$: HTMLFormElement = nativeElement<HTMLFormElement>(this.formRef$());

    const errorControl$: HTMLElement = form$.querySelector('.ng-invalid:not(form)');

    if (errorControl$) {
      errorControl$.scrollIntoView({ behavior: 'smooth' });
    }
  }

  private declineContractSaving(): void {
    this.contractState.state.patch({ formsErrorStrategy: 'default' });
    this.scrollToErrorControl();
  }
}
