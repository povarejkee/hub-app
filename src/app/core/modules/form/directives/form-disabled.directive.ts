import { Directive, EventEmitter, Input, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { isEqual } from '@noda-lib/utils/handlers';

import { TAllowStatus } from '../types/form.types';

@Directive({
  standalone: true,
  selector: '[ngFormDisabled]',
})
export class FormDisabledDirective {
  @Input('formGroup') private formGroup: UntypedFormGroup;

  @Input('ngFormDisabled') set ngFormDisabled(value: boolean) {
    const method = value ? 'disable' : 'enable';

    this.formGroup[method]();

    const status: TAllowStatus = isEqual(method, 'disable') ? 'disabled' : 'enabled';

    this._setDisabledState.emit(status);
  }

  @Output('setDisabledState') private _setDisabledState = new EventEmitter<TAllowStatus>();
}
