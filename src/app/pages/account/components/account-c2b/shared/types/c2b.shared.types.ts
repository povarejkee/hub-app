import { ListOption } from '@core/classes/ListOption';
import { TStatus } from '@core/types/state.types';
import { IAccountBank } from '@store/modules/account/interfaces/IAccountBankSettings';

export type TC2BFieldParser<T> = (account: T) => TC2BSettingsOption;
export type TC2BFieldParsersMap<T> = Record<string, TC2BFieldParser<T>>;

export type TC2BSettingsFields = {
  EUR: Array<string>;
  GBP: Array<string>;
  CAD: Array<string>;
  BRL: Array<string>;
  RON: Array<string>;
  BGN: Array<string>;
};
export type TC2BSettingsOption = ListOption<['title'], { value: string; formatType?: string; status?: TStatus }>;
export type TC2BFormControlName =
  | Extract<keyof IAccountBank, 'beneficiaryName' | 'iban'>
  | 'routingNumber'
  | 'sortCode';
