import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  input,
  InputSignal,
  model,
  ModelSignal,
  OnInit,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, UntypedFormGroup } from '@angular/forms';
import { MaskitoBuilder } from '@core/classes/MaskitoBuilder';
import { NUM_1B } from '@core/constants';
import { calculateMask } from '@core/handlers/mask.handlers';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { SelectOption, TSelectOptionWithDisabled } from '@core/modules/form/classes/SelectOption';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { MaskitoOptions } from '@maskito/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TAllowStatus, updateTreeValidity } from '@noda-lib/utils/form';
import { State, useState } from '@noda-lib/utils/state';
import { ContractState } from '@page/merchants/components/merchants-item/components/merchants-item-contract/state';
import { TUI_DEFAULT_MATCHER, tuiPure, TuiStringHandler } from '@taiga-ui/cdk';
import { combineLatest, map, tap } from 'rxjs';

import { MerchantsItemContractDb } from '../../../../db';
import {
  TActiveSettlementCurrency,
  TProcessingCurrencies,
  TSettlementCurrencyContent,
  TSettlementCurrencyToSave,
} from '../../../../types/contract-payins.types';
import { SettlementCurrenciesService } from '../../services/settlement-currencies.service';
import { SettlementCurrenciesFormService } from '../../services/settlement-currencies-form.service';
import { SettlementCurrencyFormImports } from './imports';

@Component({
  selector: 'ng-settlement-currency-form',
  templateUrl: './settlement-currency-form.component.html',
  styleUrls: ['./settlement-currency-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: SettlementCurrencyFormImports,
  providers: [OverrideErrorStrategyProvider, SettlementCurrenciesFormService],
})
export class SettlementCurrencyFormComponent implements OnInit {
  protected injector: Injector = inject(Injector);
  private settlementService: SettlementCurrenciesService = inject(SettlementCurrenciesService);
  protected settlementCurrenciesFormService: SettlementCurrenciesFormService = inject(
    SettlementCurrenciesFormService,
  );

  private settlementCurrencyContent: TSettlementCurrencyContent = getDataFromDB(
    MerchantsItemContractDb,
    [
      'settlementCurrencyContent',
    ],
  );

  protected settlementSectionDescription: Signal<string> = computed(() =>
    this.activeSettlementCurrency()?.isDefault
      ? this.settlementCurrencyContent.settlementSectionDescription.default
      : this.settlementCurrencyContent.settlementSectionDescription.additional,
  );
  protected processingSectionDescription: Signal<string> = computed(() =>
    this.activeSettlementCurrency()?.isDefault
      ? this.settlementCurrencyContent.processingSectionDescription.default
      : this.settlementCurrencyContent.processingSectionDescription.additional,
  );

  protected activeSettlementCurrency: InputSignal<TActiveSettlementCurrency> = input.required();
  protected currencies: InputSignal<TSelectOptionWithDisabled[]> = input.required();
  protected readonly globallyDisabledCurrencies: InputSignal<string[]> = input([]);

  protected readonly save: OutputEmitterRef<TSettlementCurrencyToSave> = output();
  protected readonly close: OutputEmitterRef<void> = output();

  protected contractState: State<ContractState> = useState(ContractState);

  protected defaultCurrencyValue: Signal<string>;
  protected processingOptionsSignals: Signal<TSelectOptionWithDisabled[][]>;
  public mode: WritableSignal<'edit' | 'save'> = signal('save');
  protected selectedProcessingCurrencies: WritableSignal<string[]> = signal([]);

  protected readonly defaultCurrencyOptions: Signal<SelectOption[]> = computed(
    () =>
      this.settlementService.getDefaultCurrencyOptions(
        this.currencies(),
        this.globallyDisabledCurrencies(),
        this.selectedProcessingCurrencies(),
      ) as SelectOption[],
  );

  private optionsCache: TSelectOptionWithDisabled[][] = [];
  public search: ModelSignal<string> = model('');

  private numberMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
    min: 0,
    max: NUM_1B,
  });
  protected maskWithDefault: MaskitoOptions = MaskitoBuilder.getMaskWithDefault(0, this.numberMask);

  protected readonly processingCurrencies: Signal<FormArray> = computed(() =>
    this.settlementCurrenciesFormService.processingCurrencies(),
  );

  public form: UntypedFormGroup = this.settlementCurrenciesFormService.form;

  @tuiPure
  protected filter(
    options: TSelectOptionWithDisabled[],
    search: string | null,
  ): readonly TSelectOptionWithDisabled[] {
    return options.filter((item: SelectOption): boolean =>
      TUI_DEFAULT_MATCHER(item.title, search || ''),
    );
  }

  protected readonly stringifyMultiSelect: TuiStringHandler<SelectOption> = (
    item: SelectOption,
  ): string => item.value;

  ngOnInit(): void {
    this.trackDefaultCurrencyChanges();
    this.trackProcessingOptionsChange();
    this.settlementCurrenciesFormService.initData(this.activeSettlementCurrency());
    this.mode.set('edit');
  }

  private trackDefaultCurrencyChanges(): void {
    this.defaultCurrencyValue = toSignal(this.settlementCurrenciesFormService.currencyChanges$, {
      initialValue: this.activeSettlementCurrency()?.currency ?? '',
      injector: this.injector,
    });
  }

  private trackProcessingOptionsChange(): void {
    const mapPipeFn = (
      processingValues: TProcessingCurrencies[],
    ): TSelectOptionWithDisabled[][] => {
      const newOptions: TSelectOptionWithDisabled[][] = processingValues.map(
        (v: TProcessingCurrencies, index: number) => {
          const options: SelectOption[] = this.getOptionsForValue(v);
          const areOptionsUnchanged: boolean =
            this.optionsCache[index] && this.areOptionsEqual(this.optionsCache[index], options);

          if (areOptionsUnchanged) {
            return this.optionsCache[index];
          }

          return options;
        },
      );

      this.optionsCache = newOptions;

      return newOptions;
    };

    this.processingOptionsSignals = toSignal(
      combineLatest([
        this.settlementCurrenciesFormService.processingChanges$,
        this.settlementCurrenciesFormService.currencyChanges$,
      ]).pipe(
        tap(([processingValues]) => {
          const currencies: string[] = processingValues?.flatMap(v => v?.currencies ?? []);
          this.selectedProcessingCurrencies.set(currencies);
        }),
        map(([processingValues]) => mapPipeFn(processingValues)),
      ),
      {
        initialValue: [],
        injector: this.injector,
      },
    );
  }

  protected addProcessingCurrenciesScheme(): void {
    this.settlementCurrenciesFormService.addProcessingCurrenciesScheme();
  }

  private getOptionsForValue(value: TProcessingCurrencies): SelectOption[] {
    const currentValue: string[] = value?.currencies || [];

    return this.settlementService.getProcessingOptionsForScheme(
      this.currencies(),
      this.globallyDisabledCurrencies(),
      this.defaultCurrencyValue(),
      this.selectedProcessingCurrencies(),
      currentValue,
    ) as SelectOption[];
  }

  private areOptionsEqual(
    prev: TSelectOptionWithDisabled[],
    curr: TSelectOptionWithDisabled[],
  ): boolean {
    if (prev.length !== curr.length) return false;
    if (prev === curr) return true;

    return prev.every(
      (prevOption: TSelectOptionWithDisabled, index: number) =>
        prevOption.params.isDisabled === curr[index].params.isDisabled,
    );
  }

  protected removeScheme(index: number): void {
    this.settlementCurrenciesFormService.removeProcessingCurrenciesScheme(index);
  }

  protected submit(): void {
    if (this.form.valid) {
      this.save.emit({
        settlementCurrency: this.form.getRawValue(),
        index: this.activeSettlementCurrency()?.index,
      });
      scrollToElement('.settlement-currency');

      return;
    }

    this.settlementCurrenciesFormService.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
    scrollToElement('.settlement-currency assets-control .ng-invalid');
  }

  protected unmask(value: string): string {
    return value.replace(/\s/g, '');
  }

  protected onSetDisabledState(state: TAllowStatus): void {
    if (state === 'enabled' && this.activeSettlementCurrency()?.isDefault) {
      this.form.get('currency').disable();
    }
  }
}
