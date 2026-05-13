import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { FormControlNonNullable } from '@core/modules/form/classes/FormControlNonNullable';
import { FormValidator as CoreFormValidator } from '@core/modules/form/classes/FormValidator';
import {
  TFeeForm,
  ThresholdForm,
  TSchemeForm,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

export class ThresholdUtils {
  public static getThresholdControl(schemeAmount: number = 0): FormGroup<ThresholdForm> {
    return new FormGroup<ThresholdForm>(
      {
        lowerThreshold: new FormControlNonNullable('0', [
          Validators.required,
          Validators.min(0),
        ]),
        upperThreshold: new FormControl('', [
          Validators.min(0),
        ]),
        schemes: this.getSchemeArray(schemeAmount),
      },
      {
        validators: CoreFormValidator.minNotLessThanMaxValidator(
          'lowerThreshold',
          'upperThreshold',
        ),
      },
    );
  }

  public static getSchemeControl(): FormGroup<TSchemeForm> {
    return new FormGroup<TSchemeForm>({
      cardTypes: new FormControl(
        ['MasterCard', 'Visa', 'Other'],
        [
          Validators.required,
        ],
      ),
      localFee: this.getSchemeSharedGroupControl(),
      globalFee: this.getSchemeSharedGroupControl(),
    });
  }

  public static getSchemeSharedGroupControl(): FormGroup<TFeeForm> {
    return new FormGroup<TFeeForm>({
      percentage: new FormControlNonNullable('0', [
        Validators.required,
        CoreFormValidator.numberRange(0, 100),
      ]),
      fix: new FormControlNonNullable('0', [
        Validators.required,
        Validators.min(0),
      ]),
      minimal: new FormControlNonNullable('0', [
        Validators.required,
        Validators.min(0),
      ]),
    });
  }

  private static getSchemeArray(amount: number): FormArray {
    const schemeGroups: FormGroup<TSchemeForm>[] = Array.from(
      { length: amount },
      (): FormGroup<TSchemeForm> => {
        return this.getSchemeControl();
      },
    );

    return new FormArray(schemeGroups);
  }
}
