import { SelectOption, TSelectOptionWithDisabled } from '@core/modules/form/classes/SelectOption';

import { TProcessingCurrencies, TSettlementCurrency } from '../../../types/contract-payins.types';

export class SettlementCurrenciesService {
  public getDisabledCurrencies(currencies: TSettlementCurrency[], activeIndex: number): string[] {
    if (!currencies.length) {
      return [];
    }

    const disabledCurrencies: Set<string> = new Set<string>();

    currencies.forEach((currency, i) => {
      if (i !== activeIndex) {
        this.addCurrenciesToSet(currency, disabledCurrencies);
      }
    });

    return Array.from(disabledCurrencies);
  }

  public canSelectCurrency(currency: string, disabledCurrencies: string[]): boolean {
    return !disabledCurrencies.includes(currency);
  }

  public getAvailableCurrencies(
    allCurrencies: TSelectOptionWithDisabled[],
    disabledCurrencies: string[],
  ): TSelectOptionWithDisabled[] {
    return this.createOptionsWithDisabledFlag(allCurrencies, disabledCurrencies);
  }

  public getDefaultCurrencyOptions(
    allCurrencies: TSelectOptionWithDisabled[],
    disabledCurrencies: string[],
    processingValues: string[],
  ): TSelectOptionWithDisabled[] {
    return this.createOptionsWithDisabledFlag(allCurrencies, disabledCurrencies, {
      additionalDisabledValues: processingValues,
    });
  }

  public getProcessingOptionsForScheme(
    allCurrencies: TSelectOptionWithDisabled[],
    disabledCurrencies: string[],
    defaultCurrency: string,
    allSelectedProcessing: string[],
    currentSchemeValues: string[],
  ): TSelectOptionWithDisabled[] {
    const disabledInOtherSchemes: string[] = allSelectedProcessing.filter(
      value => !currentSchemeValues.includes(value),
    );

    return this.createOptionsWithDisabledFlag(allCurrencies, disabledCurrencies, {
      additionalDisabledValues: [defaultCurrency, ...disabledInOtherSchemes],
    });
  }

  private addCurrenciesToSet(
    settlementCurrency: TSettlementCurrency,
    currenciesSet: Set<string>,
  ): void {
    if (settlementCurrency.currency) {
      currenciesSet.add(settlementCurrency.currency);
    }

    settlementCurrency.processingCurrencies?.forEach(
      (processingCurrency: TProcessingCurrencies) => {
        processingCurrency?.currencies?.forEach(currency => {
          currenciesSet.add(currency);
        });
      },
    );
  }

  private createOptionsWithDisabledFlag(
    allCurrencies: TSelectOptionWithDisabled[],
    disabledCurrencies: string[],
    options?: {
      additionalDisabledValues?: string[];
    },
  ): TSelectOptionWithDisabled[] {
    return allCurrencies.map((option: SelectOption) => {
      const isBaseDisabled: boolean = !this.canSelectCurrency(option.value, disabledCurrencies);
      const isAdditionalDisabled: boolean =
        options?.additionalDisabledValues?.includes(option.value) || false;

      return new SelectOption(option.title, option.value, {
        isDisabled: isBaseDisabled || isAdditionalDisabled,
      });
    });
  }
}
