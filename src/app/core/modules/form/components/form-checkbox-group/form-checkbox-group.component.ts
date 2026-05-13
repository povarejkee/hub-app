import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  model,
  signal,
  WritableSignal,
} from '@angular/core';
import { ControlValueAccessor, ValidationErrors, Validator } from '@angular/forms';
import {
  TCheckboxGroupOption,
  TCheckboxGroupTemplates,
  TCheckboxGroupValue,
} from '@core/modules/form/types/form.types';
import { provideControlValidator, provideFormControl } from '@noda-lib/assets/tools';

import { FormCheckboxGroupImports } from './imports';

@Component({
  selector: 'ng-form-checkbox-group',
  templateUrl: './form-checkbox-group.component.html',
  styleUrls: ['./form-checkbox-group.component.scss'],
  providers: [
    provideFormControl(FormCheckboxGroupComponent),
    provideControlValidator(FormCheckboxGroupComponent),
  ],
  imports: FormCheckboxGroupImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormCheckboxGroupComponent implements ControlValueAccessor, Validator {
  protected value: WritableSignal<TCheckboxGroupValue> = model({});
  protected disabled: WritableSignal<boolean> = signal(false);

  protected readonly options: InputSignal<TCheckboxGroupOption[]> = input.required();
  protected readonly extraTemplates: InputSignal<TCheckboxGroupTemplates> = input({});
  public readonly atLeastOneRequired: InputSignal<boolean> = input(false);

  protected onChange: (value: TCheckboxGroupValue) => void;
  public onTouched: () => void;

  public writeValue(value: TCheckboxGroupValue): void {
    this.value.set(value || {});
  }

  public registerOnChange(cb: (value: TCheckboxGroupValue) => void): void {
    this.onChange = cb;
  }

  public registerOnTouched(cb: () => void): void {
    this.onTouched = cb;
  }

  public validate(): ValidationErrors {
    if (!this.atLeastOneRequired()) {
      return null;
    }

    const atLeastOneSelected: boolean = Object.values(this.value()).some(v => v);

    return atLeastOneSelected ? null : { required: true };
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected toggle(controlName: string): void {
    this.value.update(
      (prev: TCheckboxGroupValue): TCheckboxGroupValue => ({
        ...prev,
        [controlName]: !prev[controlName],
      }),
    );
    this.onTouched();
    this.onChange(this.value());
  }
}
