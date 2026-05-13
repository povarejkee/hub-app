import { EnCurrency, EnCurrencyFull } from '@core/enums/currency.enum';

export type TCurrency = keyof typeof EnCurrency;
export type TFullCurrencyList = keyof typeof EnCurrencyFull;
