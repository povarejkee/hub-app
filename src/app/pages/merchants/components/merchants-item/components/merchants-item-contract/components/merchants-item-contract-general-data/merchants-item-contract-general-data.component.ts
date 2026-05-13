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
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { ContractForm } from '@page/merchants/components/merchants-item/components/merchants-item-contract/classes/ContractForm';
import { EnMerchantsItemContractGroupsKeys } from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/merchants-item-contract.enum';
import { IContractFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractFormComponent';
import { IContract } from '@store/modules/contract/interfaces/IContract';
import { Contract } from '@store/modules/contract/models/Contract.model';

import { MerchantsItemContractGeneralImports } from './imports/merchants-item-contract-general.imports';

@Component({
  selector: 'ng-merchants-item-contract-general-data',
  templateUrl: './merchants-item-contract-general-data.component.html',
  styleUrls: ['./merchants-item-contract-general-data.component.scss'],
  imports: MerchantsItemContractGeneralImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractGeneralDataComponent implements OnInit, IContractFormComponent {
  private fb: UntypedFormBuilder = inject(UntypedFormBuilder);

  private readonly maxAddressLength: number = 350;

  public form: UntypedFormGroup;

  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  protected initialize: OutputEmitterRef<ContractForm> = output();

  ngOnInit(): void {
    this.initForm();
    this.initToParentForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      fullRegisteredBusinessAddress: [null, Validators.maxLength(this.maxAddressLength)],
      reseller: [null],
    });
  }

  private initToParentForm(): void {
    const contractForm: ContractForm = new ContractForm(
      EnMerchantsItemContractGroupsKeys.GENERAL,
      this.form,
      this,
    );

    this.initialize.emit(contractForm);
  }

  public toFormValue({ generalMerchantData }: IContract): void {
    this.form.patchValue({
      ...generalMerchantData,
      reseller: generalMerchantData.reseller ?? 'None',
    });
  }

  public toModelValue(contract: Contract): void {
    const { value }: UntypedFormGroup = this.form;

    contract.set('generalMerchantData', value);
  }
}
