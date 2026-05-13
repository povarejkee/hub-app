import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { MaskitoBuilder } from '@core/classes/MaskitoBuilder';
import { NUM_1B, SYMBOL_INFINITY } from '@core/constants';
import { EnCurrency } from '@core/enums/currency.enum';
import { calculateMask } from '@core/handlers/mask.handlers';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { MaskitoOptions } from '@maskito/core';
import { TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { useApiHub } from '@noda-lib/utils/http';
import { State, useState } from '@noda-lib/utils/state';
import { ThresholdUtils } from '@page/merchants/components/merchants-item/components/merchants-item-contract/classes/ThresholdUtils';
import { ContractState } from '@page/merchants/components/merchants-item/components/merchants-item-contract/state';
import {
  TActiveThreshold,
  ThresholdToSave,
  TScheme,
  TSchemesControl,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { ContractApiHub } from '../../../../api';
import { ThresholdFormImports } from './imports';

@Component({
  selector: 'ng-threshold-form',
  templateUrl: './threshold-form.component.html',
  styleUrls: ['./threshold-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ThresholdFormImports,
  providers: [OverrideErrorStrategyProvider],
})
export class ThresholdFormComponent implements OnInit {
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  protected primaryCurrency: EnCurrency =
    useApiHub(ContractApiHub).cardPayinsContract$.value().primaryCurrency;

  protected contractState: State<ContractState> = useState(ContractState);

  public mode: WritableSignal<'edit' | 'save'> = signal('save');

  protected readonly maxSchemeAmount: number = 3;
  protected readonly infinitySymbol: string = SYMBOL_INFINITY;

  protected maskWithDefault: (
    defaultValue: string,
    optionalMask: MaskitoOptions,
  ) => MaskitoOptions = MaskitoBuilder.getMaskWithDefault;

  protected numberMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
    min: 0,
    max: NUM_1B,
  });

  public form: FormGroup;

  protected get upperThresholdValue(): string {
    return this.form.get('upperThreshold').value;
  }

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  protected schemesControl: FormArray<TSchemesControl>;

  protected activeThreshold: InputSignal<TActiveThreshold> = input.required();
  protected validationErrors: InputSignal<string[]> = input([]);

  protected readonly save: OutputEmitterRef<ThresholdToSave> = output();
  protected readonly close: OutputEmitterRef<void> = output();

  ngOnInit(): void {
    this.initForm();
    this.initData();
  }

  private initForm(): void {
    this.form = ThresholdUtils.getThresholdControl();

    this.schemesControl = this.form.get('schemes') as FormArray<TSchemesControl>;
  }

  private initData(): void {
    if (!this.activeThreshold()) {
      this.addScheme();

      return;
    }

    this.activeThreshold().schemes.forEach((): void => this.addScheme());
    this.form.patchValue(this.activeThreshold());
    this.mode.set('edit');
  }

  protected addScheme(value?: TScheme): void {
    const scheme = ThresholdUtils.getSchemeControl();

    if (value) {
      scheme.patchValue(value);
    }

    this.schemesControl.push(scheme);
  }

  protected submit(): void {
    if (this.form.valid) {
      this.save.emit({ threshold: this.form.value, index: this.activeThreshold()?.index });
      scrollToElement('.threshold-form');

      return;
    }

    this.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
    scrollToElement('.threshold-form .ng-invalid:not(form):not(fieldset):not(div)');
  }

  protected onCancelHandler(): void {
    this.close.emit();
  }

  protected unmask(value: string): string {
    return value.replace(/\s/g, '');
  }

  protected onDeleteScheme(schemeIndex: number): void {
    this.schemesControl.removeAt(schemeIndex);
  }

  protected onDuplicateScheme(schemeIndex: number): void {
    const schemeToDuplicate: TScheme = this.schemesControl.at(schemeIndex).getRawValue();
    this.addScheme(schemeToDuplicate);
  }
}
