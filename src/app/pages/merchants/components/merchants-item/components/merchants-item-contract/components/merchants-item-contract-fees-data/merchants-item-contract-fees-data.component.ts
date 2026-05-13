import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { ApiHub, CacheRequest, useApiHub } from '@noda-lib/utils/http';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { IContract, IFeesData } from '@store/modules/contract/interfaces/IContract';
import { Contract } from '@store/modules/contract/models/Contract.model';

import { ContractForm } from '../../classes/ContractForm';
import { EnMerchantsItemContractGroupsKeys } from '../../enums/merchants-item-contract.enum';
import { IContractFormComponent } from '../../interfaces/IContractFormComponent';
import { MerchantsItemContractFeesDataImports } from './imports/merchants-item-contract-fees-data.imports';

@Component({
  selector: 'ng-merchants-item-contract-fees-data',
  templateUrl: './merchants-item-contract-fees-data.component.html',
  styleUrls: ['./merchants-item-contract-fees-data.component.scss'],
  imports: MerchantsItemContractFeesDataImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractFeesDataComponent implements OnInit, IContractFormComponent {
  private readonly fb: FormBuilder = inject(FormBuilder);

  private contractApiHub: ApiHub<ContractApiHub> = useApiHub(ContractApiHub);

  protected integrationOptionsCache: CacheRequest<SelectOption[]> =
    this.contractApiHub.getIntegrationOptions$.cache();

  public form: UntypedFormGroup;

  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  protected initialize: OutputEmitterRef<ContractForm> = output();

  ngOnInit(): void {
    this.initForm();
    this.initToParentForm();
  }

  public toFormValue({ feesData }: IContract): void {
    const { integrationType }: IFeesData = feesData;

    this.form.patchValue({
      ...feesData,
      integrationType: integrationType ?? 'Direct',
    });
  }

  public toModelValue(contract: Contract): void {
    const { value }: UntypedFormGroup = this.form;

    contract.set('feesData', value);
  }

  private initToParentForm(): void {
    const contractForm: ContractForm = new ContractForm(
      EnMerchantsItemContractGroupsKeys.FEES_DATA,
      this.form,
      this,
    );

    this.initialize.emit(contractForm);
  }

  private initForm(): void {
    this.form = this.fb.group({
      integrationType: [null],
      gatewayFee: [null, Validators.max(99)],
      minimumMonthlyFee: [null],
      feeExemptionPeriod: [null, Validators.max(12)],
    });
  }
}
