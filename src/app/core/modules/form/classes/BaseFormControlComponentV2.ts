import { signal, WritableSignal } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';

export abstract class BaseFormControlComponentV2<T = any> implements ControlValueAccessor {
  public readonly value: WritableSignal<T> = signal(null);
  public readonly disabled: WritableSignal<boolean> = signal(false);

  public onChange: (value: T) => void = () => {};
  public onTouched: () => void = () => {};

  public writeValue(obj: T): void {
    this.value.set(obj);
  }

  public registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected setValue(value: T): void {
    this.value.set(value);
    this.onChange(value);
  }
}
