import { Injectable, signal, WritableSignal } from '@angular/core';
import { NgControl } from '@angular/forms';
import { TErrorStrategyFn, TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';

@Injectable()
export class OverrideErrorStrategyService {
  private readonly errorStrategyUpdateOn: WritableSignal<'default' | 'error'> = signal('default');

  public isShowErrors: TOverrideErrorsStrategyFn = (
    formControl: NgControl,
    tokenStrategyFn: TErrorStrategyFn,
  ): boolean => this.errorStrategyUpdateOn() === 'error' || tokenStrategyFn(formControl);

  public setError(): void {
    this.errorStrategyUpdateOn.set('error');
  }

  public resetError(): void {
    this.errorStrategyUpdateOn.set('default');
  }
}
