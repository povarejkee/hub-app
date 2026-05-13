import { Directive, Input } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Directive({
  standalone: true,
  selector: '[ngUpdateFormValue]',
  exportAs: 'formValueRef',
})
export class UpdateFormValueDirective {
  @Input('ngUpdateFormValueType') private type: 'control' | 'form' = 'form';
  @Input('formControl')
  private formControl: UntypedFormControl = null;
  @Input('formGroup') private formGroup: UntypedFormGroup = null;

  @Input('ngUpdateFormValue') private _ngUpdateFormValue(value: any) {
    const el$ = this.getControlElement();

    if (el$) {
      this.update(el$, value);
    } else {
      setTimeout(this.update, 0, el$, value);
    }
  }

  private getControlElement(): UntypedFormControl | UntypedFormGroup {
    return this.type === 'form' ? this.formGroup : this.formControl;
  }

  private update(el$: UntypedFormControl | UntypedFormGroup, value: any) {
    el$.patchValue(value);
  }

  public getValue(): any {
    const el$ = this.getControlElement();

    return el$.value;
  }
}
