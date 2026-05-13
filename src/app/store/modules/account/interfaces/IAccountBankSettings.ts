import { TEnumKeys } from '@noda-lib/utils/types';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { TCurrency } from '@store/types/store.types';

import { EnAccountBankSettingsValue } from '../enums/account.enums';

export interface IAccountBankSettings {
  state: IAccountBankSettingsState;
  bankStatement: IDocument;
}
export interface IAccountBankCurrencies {
  currencies: TCurrency[];
}

export interface IAccountBankSettingsState {
  value: EnAccountBankSettingsValue;
  name: TEnumKeys<typeof EnAccountBankSettingsValue>;
  helpRequested: boolean;
  helpRequestedOn: string;
  account?: IAccountBank;
  accounts: IAccountBank[];
}
export interface IAccountBank {
  currency: TCurrency;
  beneficiaryName: string;
  iban: string;
  sortCode: string;
  routingNumber: string;
  bankInstitutionNumber: string;
  transitNumber: string;
  accountNumber: string;
  taxId: string;
  accountName: string;
}
