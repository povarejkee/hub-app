import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { ContractForm } from '@page/merchants/components/merchants-item/components/merchants-item-contract/classes/ContractForm';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { EnMerchantsItemContractGroupsKeys } from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/merchants-item-contract.enum';
import { IContractFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractFormComponent';
import { IContract } from '@store/modules/contract/interfaces/IContract';
import { Contract } from '@store/modules/contract/models/Contract.model';

import { TMerchantsItemContractPrimaryCurrencyForm } from '../../types/contract.types';
import { MerchantsItemContractPrimaryCurrencyImports } from './imports/merchants-item-contract-primary-currency.imports';

@Component({
  selector: 'ng-merchants-item-contract-primary-currency',
  templateUrl: './merchants-item-contract-primary-currency.component.html',
  styleUrls: ['./merchants-item-contract-primary-currency.component.scss'],
  imports: MerchantsItemContractPrimaryCurrencyImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractPrimaryCurrencyComponent
  implements OnInit, IContractFormComponent
{
  public form: FormGroup<TMerchantsItemContractPrimaryCurrencyForm>;
  public currencies: SelectOption[] = getDataFromDB(MerchantsItemContractDb, [
    'currencies',
  ]);

  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  protected initialize: OutputEmitterRef<ContractForm> = output();

  ngOnInit(): void {
    this.initForm();
    this.initToParentForm();
  }

  private initForm(): void {
    this.form = new FormGroup({
      primaryCurrency: new FormControl(null),
    });
  }

  private initToParentForm(): void {
    const contractForm: ContractForm = new ContractForm(
      EnMerchantsItemContractGroupsKeys.PRIMARY_CURRENCY,
      this.form,
      this,
    );

    this.initialize.emit(contractForm);
  }

  public toFormValue({ primaryCurrency }: IContract): void {
    this.form.patchValue({
      primaryCurrency,
    });
  }

  public toModelValue(contract: Contract): void {
    const { value }: FormGroup<TMerchantsItemContractPrimaryCurrencyForm> = this.form;

    contract.set('primaryCurrency', value.primaryCurrency);
  }
}
