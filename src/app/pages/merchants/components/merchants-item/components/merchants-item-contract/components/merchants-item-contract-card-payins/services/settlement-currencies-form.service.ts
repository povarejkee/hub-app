import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { FormArray, FormControl, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { FormControlNonNullable } from '@core/modules/form/classes/FormControlNonNullable';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { TForm, TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { distinctUntilChanged, Observable, shareReplay } from 'rxjs';

import {
  TActiveSettlementCurrency,
  TProcessingCurrencies,
} from '../../../types/contract-payins.types';

@Injectable()
export class SettlementCurrenciesFormService {
  public readonly overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );
  public readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  public processingCurrencies: WritableSignal<FormArray> = signal(new FormArray([]));

  public readonly form: UntypedFormGroup = new FormGroup({
    isDefault: new FormControl(false),
    currency: new FormControl(null, [Validators.required]),
    processingCurrencies: new FormArray([]),
  });

  private get processingCurrenciesArray(): FormArray {
    return this.form.get('processingCurrencies') as FormArray;
  }

  public readonly currencyChanges$: Observable<string> = this.form
    .get('currency')
    ?.valueChanges.pipe(distinctUntilChanged(), shareReplay(1));

  public readonly processingChanges$: Observable<TProcessingCurrencies[]> =
    this.processingCurrenciesArray.valueChanges;

  public initData(activeItem: TActiveSettlementCurrency): void {
    if (!activeItem) {
      return;
    }

    activeItem.processingCurrencies?.forEach((): void => this.addProcessingCurrenciesScheme());
    this.form.patchValue(activeItem);
  }

  public createProcessingCurrenciesFormGroup(): FormGroup<TForm<TProcessingCurrencies>> {
    return new FormGroup({
      currencies: new FormControl([], [Validators.required]),
      conversionMarginPercent: new FormControlNonNullable(0, [
        Validators.required,
        FormValidator.numberRange(0, 100),
      ]) as FormControl<number>,
    });
  }

  public addProcessingCurrenciesScheme(): void {
    const processingCurrenciesScheme: FormGroup<TForm<TProcessingCurrencies>> =
      this.createProcessingCurrenciesFormGroup();

    this.processingCurrenciesArray.push(processingCurrenciesScheme);
    this.processingCurrencies.set(this.processingCurrenciesArray);
  }

  public removeProcessingCurrenciesScheme(index: number): void {
    this.processingCurrenciesArray.removeAt(index);
    this.processingCurrencies.set(this.processingCurrenciesArray);
  }
}
