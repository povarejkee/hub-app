import { HttpErrorResponse } from '@angular/common/http';
import { signal, WritableSignal } from '@angular/core';
import { AbstractControl, NgControl, UntypedFormGroup } from '@angular/forms';
import { IResponseError } from '@core/api/interfaces/IResponseError';
import {
  FormValueMessage,
  TErrorStrategyFn,
  TOverrideErrorsStrategyFn,
} from '@noda-lib/assets/form';
import { recordObject } from '@noda-lib/utils/handlers';

import { TAsyncErrors } from '../types/form.types';

export class AsyncValidation<T extends readonly string[]> {
  private readonly asyncErrors: TAsyncErrors<T>;

  constructor(keys: T) {
    this.asyncErrors = recordObject(keys, signal([]));
  }

  public getErrorsSignal(controlName: T[number]): WritableSignal<FormValueMessage[]> {
    return this.asyncErrors[controlName];
  }

  public initializeErrors({ error }: HttpErrorResponse, form: UntypedFormGroup): void {
    error?.map(({ propertyName, errorMessage }: IResponseError): void => {
      const formControl: AbstractControl = form.get(propertyName);
      const message: FormValueMessage = new FormValueMessage(
        'error',
        String(formControl.value),
        errorMessage,
      );

      this.asyncErrors[propertyName as T[number]].update(errors => errors.concat(message));
      formControl.updateValueAndValidity();
    });
  }

  public overrideErrorStrategyFn: TOverrideErrorsStrategyFn = (
    formControl: NgControl,
    tokenStrategyFn: TErrorStrategyFn,
  ): boolean => {
    return this.hasErrors() || tokenStrategyFn(formControl);
  };

  public clearErrors(): void {
    Object.values(this.asyncErrors).forEach((signal: WritableSignal<FormValueMessage[]>) => {
      signal.set([]);
    });
  }

  private hasErrors(): boolean {
    return Object.values(this.asyncErrors).some(
      (signal: WritableSignal<FormValueMessage[]>) => signal().length > 0,
    );
  }
}
