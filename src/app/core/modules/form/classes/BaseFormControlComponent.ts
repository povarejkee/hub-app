import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Injector,
  Input,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { ControlValueAccessor, NgControl, ValidationErrors, Validators } from '@angular/forms';
import { MatFormFieldAppearance } from '@angular/material/form-field';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { isEqual, isNotNullish, isNullish } from '@noda-lib/utils/handlers';
import { ISimple } from '@noda-lib/utils/interfaces';

import { ControlErrorMessagesDB } from '../db/control-error-messages.db';
import { completeFormCtrlErrors } from '../handlers/form.handlers';
import { TControlErrorModule, TControlMode, TErrorStrategy } from '../types/form.types';
import { ErrorMatcher } from './ErrorStateMatcher';

@Component({
  selector: 'base-form-control',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export abstract class BaseFormControlComponent<T = any>
  implements ControlValueAccessor, OnInit, OnDestroy
{
  public value: T;
  public disabled: boolean;
  public formControl: NgControl;
  public errors: string[];
  public errorMatcher: ErrorMatcher;
  public errorStrategy: TErrorStrategy = 'pristine';
  public required: boolean = false;
  public appearance: MatFormFieldAppearance = 'outline';

  @Input('fieldName') public fieldName: string = '';
  @Input('formControlName') public formControlName: string;
  @Input('locator') public locator: string;
  /**
   * @param mode equal  "theme"  for all components in project
   * @param mode equal  "table" for only TableColumnFilterComponent
   */
  @Input('mode') public mode: TControlMode = 'theme';
  @Input('label') public label: string = 'Enter a value';
  @Input('clearValidatorsBeforeDestroy')
  public clearValidatorsBeforeDestroy: boolean = false;
  @Input('clearValueBeforeDestroy')
  public clearValueBeforeDestroy: boolean = false;

  @Input('errorStrategy')
  public set _errorStrategy(errorStrategy: TErrorStrategy) {
    this.errorStrategy = errorStrategy ?? 'pristine';
    this.errorMatcher?.setStrategy(errorStrategy);
  }

  @Input('errors')
  private set _errors(value: string[]) {
    if (value) {
      this.updateCustomErrors(value);
      this.formControl.control.updateValueAndValidity();
    }
  }

  @Input('errorModule')
  public errorModule: TControlErrorModule;

  @Input('reset') public reset: boolean;
  @Input('readonly') public readonly: boolean = false;
  @Input('resetValue') public resetVal: any = null;
  @Input() public loading: boolean = false;

  @Input('required')
  private set _required(value: boolean) {
    this.required = value;

    setTimeout(() => {
      this.checkedRequiredValidator(this.required);
    }, 0);
  }

  protected onChange: (v: any) => void = (v: any) => {};
  public onTouched: () => void = () => {};

  constructor(
    protected injector: Injector,
    protected cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.initFormControl();
  }

  ngOnDestroy(): void {
    this.clearValidators();
    this.clearValue();
  }

  private initFormControl(): void {
    this.formControl = this.injector.get(NgControl);

    this.errorMatcher = new ErrorMatcher(
      this.formControl,
      this.isExistCustomErrors,
      this.errorStrategy,
    );
  }

  private clearValidators(): void {
    if (this.clearValidatorsBeforeDestroy) {
      const { control } = this.formControl;

      control.clearValidators();
      control.clearAsyncValidators();
    }
  }

  private clearValue(): void {
    if (this.clearValueBeforeDestroy) {
      this.setValue(null);
    }
  }

  abstract setValue(value: unknown): void;

  abstract writeValue(value: unknown): void;

  public detect(): void {
    queueMicrotask(() => this.cdr.detectChanges());
  }

  registerOnChange(cb: (v: any) => void): void {
    this.onChange = cb;
  }

  registerOnTouched(cb: () => void): void {
    this.onTouched = cb;
  }

  setDisabledState(status: boolean): void {
    this.disabled = status;
    this.detect();
  }

  public resetValue(e: Event): void {
    e.stopPropagation();
    this.setValue(this.resetVal);
  }

  @Bind()
  protected isExistCustomErrors(): boolean {
    return Boolean(this.errors) && Array.isArray(this.errors);
  }

  protected updateCustomErrors(errors: string[]): void {
    this.errors = errors;
    this.formControl.control.updateValueAndValidity();
  }

  private getControlErrorModule(): ISimple<string> {
    return this.errorModule ? getDataFromDB(ControlErrorMessagesDB, [this.errorModule]) : {};
  }

  public getErrorsMessages(): string[] {
    if (this.loading) {
      this.updateCustomErrors(null);

      return [];
    }

    const errors: ValidationErrors = this.formControl?.errors;
    const errorsArray: string[] =
      completeFormCtrlErrors(errors, this.fieldName || this.label, this.getControlErrorModule()) ||
      [];

    if (this.isExistCustomErrors()) {
      errorsArray.push(...this.errors);
    }

    return errorsArray.slice(0, 1);
  }

  private checkedRequiredValidator(required: boolean): void {
    const { control }: NgControl = this.formControl;
    const isAddValidator: boolean = !control.hasValidator(Validators.required) && required;
    const isRemoveValidator: boolean = control.hasValidator(Validators.required) && !required;

    if (isAddValidator) {
      control.addValidators(Validators.required);
    }

    if (isRemoveValidator) {
      control.removeValidators(Validators.required);
      control.updateValueAndValidity();

      this.detect();
    }
  }

  public get isShowResetIcon(): boolean {
    const { reset, disabled, readonly } = this;
    const flags: boolean[] = [
      reset || isEqual(this.mode, 'table'),
      !disabled,
      !readonly,
      isNotNullish(this.value),
    ];

    return flags.every(flag => flag);
  }

  public isDisabledReset(): boolean {
    const { readonly } = this;
    const { disabled } = this.formControl;

    return disabled || readonly || isNullish(this.value);
  }

  public controlToDefaultState(): void {
    this.formControl.control.markAsPristine();
    this.formControl.control.markAsUntouched();
  }
}
