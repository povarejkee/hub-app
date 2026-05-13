import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  Signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { ContractForm } from '@page/merchants/components/merchants-item/components/merchants-item-contract/classes/ContractForm';
import { MerchantsItemContractFeesComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-fees/merchants-item-contract-fees.component';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { EnMerchantsItemContractGroupsKeys } from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/merchants-item-contract.enum';
import { IContractFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractFormComponent';
import { transformFeeThresholdsToFormGroup } from '@page/merchants/components/merchants-item/components/merchants-item-contract/shared/handlers/shared.handlers';
import { TMainContractFormValue } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract.types';
import { IContract, IPayinsContractData } from '@store/modules/contract/interfaces/IContract';
import { IThreshold } from '@store/modules/contract/interfaces/IThreshold';
import { Contract } from '@store/modules/contract/models/Contract.model';
import { map, startWith } from 'rxjs';

import { MerchantsItemContractPayinsImports } from './imports/merchants-item-contract-payins.imports';

@Component({
  selector: 'ng-merchants-item-contract-payins',
  templateUrl: './merchants-item-contract-payins.component.html',
  styleUrls: ['./merchants-item-contract-payins.component.scss'],
  imports: MerchantsItemContractPayinsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractPayinsComponent implements OnInit, IContractFormComponent {
  public fb: UntypedFormBuilder = inject(UntypedFormBuilder);
  private injector: Injector = inject(Injector);

  public frequencies: SelectOption[] = getDataFromDB(MerchantsItemContractDb, [
    'payins',
    'frequencies',
  ]);

  public form: UntypedFormGroup;
  protected primaryCurrency: Signal<string>;

  protected errorStrategy: InputSignal<TErrorStrategy> = input(null);

  protected initialize: OutputEmitterRef<ContractForm> = output();

  private readonly feesForm$: Signal<MerchantsItemContractFeesComponent> = viewChild('feesRef');

  ngOnInit(): void {
    this.initForm();
    this.initToParentForm();
    this.setPrimaryCurrency();
  }

  private setPrimaryCurrency(): void {
    this.primaryCurrency = toSignal<string>(
      this.form.parent.get('primaryCurrency').valueChanges.pipe(
        map(currency => currency.primaryCurrency),
        startWith(this.form.parent.get('primaryCurrency').value.primaryCurrency),
      ),
      { injector: this.injector },
    );
  }

  public get fees(): UntypedFormArray {
    return this.form.get('feeThresholds') as UntypedFormArray;
  }

  private initForm(): void {
    this.form = this.fb.group({
      contractNumber: [null],
      startDate: [null],
      settlementFrequency: [null],
      bankSettlementFee: [null, Validators.max(99)],
      cryptoSettlementFee: [null, Validators.max(100)],
      billingEmailAddresses: [null, FormValidator.multipleEmailsValidator()],
      minimumSettlementAmount: [null, Validators.max(1000000)],
      c2bAcceptanceFee: [null, Validators.max(100)],
      minimalCommissionFeeAmount: [null],
      feeThresholds: this.fb.array([]),
      comment: [null],
    });
  }

  private initToParentForm(): void {
    const contractForm: ContractForm = new ContractForm(
      EnMerchantsItemContractGroupsKeys.PAYINS,
      this.form,
      this,
    );

    this.initialize.emit(contractForm);
  }

  public toFormValue({ payinsContractData }: IContract): void {
    const { billingEmailAddresses, feeThresholds }: IPayinsContractData = payinsContractData;

    this.form.patchValue({
      ...payinsContractData,
      billingEmailAddresses: billingEmailAddresses?.join(' '),
    });

    transformFeeThresholdsToFormGroup.call(this, feeThresholds);
  }

  public toModelValue(contract: Contract): void {
    const { value }: UntypedFormGroup = this.form;

    this.decorateValue(value);

    contract.set('payinsContractData', value);
  }

  private decorateValue(value: TMainContractFormValue['payinsContractData']): void {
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

  public initChildForm(form: ContractForm): void {
    this.initialize.emit(form);
  }
}
