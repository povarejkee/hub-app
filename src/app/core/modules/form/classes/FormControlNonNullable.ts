import { AsyncValidatorFn, FormControl, ValidatorFn } from '@angular/forms';
import { isNullish } from '@noda-lib/utils/handlers';

export class FormControlNonNullable<T> extends FormControl<T> {
  constructor(
    public readonly defaultValue: T,
    validators: ValidatorFn[] = [],
    asyncValidators: AsyncValidatorFn[] = [],
  ) {
    super(defaultValue, { validators, asyncValidators, nonNullable: true });
  }

  private normalize(value: T): T {
    return isNullish(value) || value === '' ? this.defaultValue : value;
  }

  public override setValue(
    value: T,
    options?: {
      onlySelf?: boolean;
      emitEvent?: boolean;
      emitModelToViewChange?: boolean;
      emitViewToModelChange?: boolean;
    },
  ): void {
    super.setValue(this.normalize(value), options);
  }

  public override patchValue(
    value: T,
    options?: {
      onlySelf?: boolean;
      emitEvent?: boolean;
      emitModelToViewChange?: boolean;
      emitViewToModelChange?: boolean;
    },
  ): void {
    super.patchValue(this.normalize(value), options);
  }
}
