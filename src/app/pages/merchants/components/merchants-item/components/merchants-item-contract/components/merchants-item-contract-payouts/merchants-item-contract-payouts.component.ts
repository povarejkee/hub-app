import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  Signal,
  viewChild,
} from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { ApiHub, CacheRequest, useApiHub } from '@noda-lib/utils/http';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { ContractForm } from '@page/merchants/components/merchants-item/components/merchants-item-contract/classes/ContractForm';
import { MerchantsItemContractFeesComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-fees/merchants-item-contract-fees.component';
import { EnMerchantsItemContractGroupsKeys } from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/merchants-item-contract.enum';
import { IContractFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractFormComponent';
import { transformFeeThresholdsToFormGroup } from '@page/merchants/components/merchants-item/components/merchants-item-contract/shared/handlers/shared.handlers';
import { TMainContractFormValue } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract.types';
import { IContract, IPayoutsContractData } from '@store/modules/contract/interfaces/IContract';
import { IThreshold } from '@store/modules/contract/interfaces/IThreshold';
import { Contract } from '@store/modules/contract/models/Contract.model';

import { MerchantsItemContractPayoutsImports } from './imports/merchants-item-contract-payouts.imports';

@Component({
  selector: 'ng-merchants-item-contract-payouts',
  templateUrl: './merchants-item-contract-payouts.component.html',
  styleUrls: ['./merchants-item-contract-payouts.component.scss'],
  imports: MerchantsItemContractPayoutsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractPayoutsComponent implements OnInit, IContractFormComponent {
  public readonly fb: UntypedFormBuilder = inject(UntypedFormBuilder);

  private contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub);

  protected integrationOptionsCache: CacheRequest<SelectOption[]> =
    this.contractApiHub.getIntegrationOptions$.cache();

  public form: UntypedFormGroup;

  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  protected initialize: OutputEmitterRef<ContractForm> = output();

  private readonly feesForm$: Signal<MerchantsItemContractFeesComponent> = viewChild('feesRef');

  ngOnInit(): void {
    this.initForm();
    this.initToParentForm();
  }

  public get fees(): UntypedFormArray {
    return this.form.get('feeThresholds') as UntypedFormArray;
  }

  private initForm(): void {
    this.form = this.fb.group({
      contractNumber: [null],
      integrationType: [null],
      startDate: [null],
      billingEmailAddresses: [null, FormValidator.multipleEmailsValidator()],
      feeThresholds: this.fb.array([]),
      comment: [null],
    });
  }

  private initToParentForm(): void {
    const contractForm: ContractForm = new ContractForm(
      EnMerchantsItemContractGroupsKeys.PAYOUTS,
      this.form,
      this,
    );

    this.initialize.emit(contractForm);
  }

  public toFormValue({ payoutsContractData }: IContract): void {
    const { billingEmailAddresses, feeThresholds, integrationType }: IPayoutsContractData =
      payoutsContractData;

    this.form.patchValue({
      ...payoutsContractData,
      billingEmailAddresses: billingEmailAddresses?.join(' '),
      integrationType: integrationType ?? 'Direct',
    });

    transformFeeThresholdsToFormGroup.call(this, feeThresholds);
  }

  public toModelValue(contract: Contract): void {
    const { value }: UntypedFormGroup = this.form;

    this.decorateValue(value);

    contract.set('payoutsContractData', value);
  }

  private decorateValue(value: TMainContractFormValue['payoutsContractData']): void {
    value.billingEmailAddresses = value.billingEmailAddresses?.split(' ') as any;

    value.feeThresholds.forEach((threshold: IThreshold) => {
      if (threshold.upperThreshold === ('-' as any)) {
        threshold.upperThreshold = 0;
      }
    });
  }

  public resetThresholds(): void {
    (this.form.get('feeThresholds') as UntypedFormArray).clear();

    setTimeout(() => {
      this.feesForm$().detect();
    }, 0);
  }
}
