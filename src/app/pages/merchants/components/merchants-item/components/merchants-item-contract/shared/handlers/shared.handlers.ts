import { UntypedFormArray, UntypedFormGroup, Validators } from '@angular/forms';
import { MerchantsItemContractPayinsComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-payins/merchants-item-contract-payins.component';
import { MerchantsItemContractPayoutsComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-payouts/merchants-item-contract-payouts.component';
import { IThreshold } from '@store/modules/contract/interfaces/IThreshold';

export function transformFeeThresholdsToFormGroup(
  this: MerchantsItemContractPayinsComponent | MerchantsItemContractPayoutsComponent,
  fees: IThreshold[],
): void {
  const formArray: UntypedFormArray = this.form.get('feeThresholds') as UntypedFormArray;
  const fields: object = {
    lowerThreshold: [null],
    upperThreshold: [null],
    feePercentage: [null, Validators.max(100)],
    feeFixAmount: [null],
  };

  if (fees) {
    fees.forEach((fee: IThreshold) => {
      const feeForm: UntypedFormGroup = this.fb.group({ ...fields });

      if (fee.upperThreshold === 0) {
        fee.upperThreshold = '-' as any;
      }

      feeForm.patchValue(fee);
      formArray.push(feeForm);
    });
  } else {
    const feeForm: UntypedFormGroup = this.fb.group({
      ...fields,
      lowerThreshold: [0],
      upperThreshold: ['-'],
    });

    formArray.push(feeForm);
  }
}
