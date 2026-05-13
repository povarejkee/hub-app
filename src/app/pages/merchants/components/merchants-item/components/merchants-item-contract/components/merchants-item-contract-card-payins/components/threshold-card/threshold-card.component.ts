import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { SYMBOL_INFINITY } from '@core/constants';
import { EnCurrency } from '@core/enums/currency.enum';
import { MaskitoOptions, maskitoTransform } from '@maskito/core';
import { maskitoNumberOptionsGenerator } from '@maskito/kit';
import { OnChange } from '@noda-lib/utils/decorators';
import { useApiHub } from '@noda-lib/utils/http';
import { CurrencySymbolPipe } from '@noda-lib/utils/pipes';
import {
  Threshold,
  ThresholdAction,
  TScheme,
  TSchemeData,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { ContractApiHub } from '../../../../api';
import { ThresholdCardImports, ThresholdCardProviders } from './imports';

@Component({
  selector: 'ng-threshold-card',
  templateUrl: './threshold-card.component.html',
  styleUrls: ['./threshold-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ThresholdCardImports,
  providers: ThresholdCardProviders,
})
export class ThresholdCardComponent {
  private readonly currencySymbolPipe: CurrencySymbolPipe = inject(CurrencySymbolPipe);

  protected primaryCurrency: EnCurrency =
    useApiHub(ContractApiHub).cardPayinsContract$.value().primaryCurrency;
  private readonly currencySymbol: string = this.currencySymbolPipe.transform(this.primaryCurrency);

  protected lowerThreshold: WritableSignal<string> = signal('0');
  protected upperThreshold: WritableSignal<string> = signal('0');
  protected schemes: WritableSignal<TScheme[]> = signal([]);
  protected dropdownOpen: WritableSignal<boolean> = signal(false);

  protected readonly maskitoOptions: Required<MaskitoOptions> = maskitoNumberOptionsGenerator({
    thousandSeparator: ' ',
    maximumFractionDigits: 2,
  });

  protected thresholdCardTitle: Signal<string> = computed(() => {
    const lowerThreshold: string = this.formatAmountWithCurrency(this.lowerThreshold());
    const upperThreshold: string = this.upperThreshold()
      ? this.formatAmountWithCurrency(this.upperThreshold())
      : SYMBOL_INFINITY;

    return `Threshold ${lowerThreshold} \u2013 ${upperThreshold}`;
  });

  protected index: InputSignal<number> = input.required();
  protected threshold: InputSignal<Threshold> = input.required();
  protected editable: InputSignal<boolean> = input(true);

  protected readonly edit: OutputEmitterRef<number> = output();
  protected readonly delete: OutputEmitterRef<number> = output();
  protected readonly duplicate: OutputEmitterRef<number> = output();

  @OnChange('threshold')
  private initFields({ lowerThreshold, upperThreshold, schemes }: Threshold): void {
    this.lowerThreshold.set(lowerThreshold || '0');
    this.upperThreshold.set(upperThreshold || '');
    this.schemes.set(schemes);
  }

  private formatAmountWithCurrency(value: string): string {
    return `${this.currencySymbol}\u00A0${maskitoTransform(String(value), this.maskitoOptions)}`;
  }

  protected parseScheme(schemes: TScheme[]): TSchemeData[] {
    return schemes.map(({ cardTypes, globalFee, localFee }: TScheme) => {
      const cardTypesStr: string = cardTypes.join(', ');
      const percentage: string = `Local ${localFee.percentage}%, Global ${globalFee.percentage}%`;

      return {
        cardTypes: cardTypesStr,
        percentage,
      };
    });
  }

  protected onActionHandler(action: ThresholdAction): void {
    this[action]?.emit(this.index());
    this.dropdownOpen.set(false);
  }
}
