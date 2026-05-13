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
import { FormBuilder, FormControl, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { IContract } from '@store/modules/contract/interfaces/IContract';
import { Contract } from '@store/modules/contract/models/Contract.model';

import { ContractForm } from '../../classes/ContractForm';
import { EnMerchantsItemContractGroupsKeys } from '../../enums/merchants-item-contract.enum';
import { IContractFormComponent } from '../../interfaces/IContractFormComponent';
import { MerchantsItemContractRefillNettingImports } from './imports/merchants-item-contract-refill-netting.imports';

@Component({
  selector: 'ng-merchants-item-contract-refill-netting',
  templateUrl: './merchants-item-contract-refill-netting.component.html',
  styleUrls: ['./merchants-item-contract-refill-netting.component.scss'],
  imports: MerchantsItemContractRefillNettingImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractRefillNettingComponent implements OnInit, IContractFormComponent {
  private fb: FormBuilder = inject(FormBuilder);

  public form: UntypedFormGroup;

  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);
  protected initialize: OutputEmitterRef<ContractForm> = output();

  protected get refillContractData(): FormControl {
    return this.form.get('refillContractData.feePercentage') as FormControl;
  }

  protected get nettingContractData(): FormControl {
    return this.form.get('nettingContractData.feePercentage') as FormControl;
  }

  ngOnInit(): void {
    this.initForm();
    this.initToParentForm();
  }

  public toFormValue({ refillContractData, nettingContractData }: IContract): void {
    this.form.patchValue({
      refillContractData,
      nettingContractData,
    });
  }

  public toModelValue(contract: Contract): void {
    const { value }: UntypedFormGroup = this.form;

    contract.set('refillContractData', value.refillContractData);
    contract.set('nettingContractData', value.nettingContractData);
  }

  private initToParentForm(): void {
    const contractForm: ContractForm = new ContractForm(
      (EnMerchantsItemContractGroupsKeys.REFILL_FEES,
      EnMerchantsItemContractGroupsKeys.NETTING_FEES),
      this.form,
      this,
    );

    this.initialize.emit(contractForm);
  }

  private initForm(): void {
    this.form = this.fb.group({
      refillContractData: new FormGroup({
        feePercentage: new FormControl(null, Validators.max(100)),
      }),
      nettingContractData: new FormGroup({
        feePercentage: new FormControl(null, Validators.max(100)),
      }),
    });
  }
}
