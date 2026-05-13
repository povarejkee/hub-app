import { isEqualStrings } from '@noda-lib/utils/handlers';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';

export function isNodaBankAccount(value: EnAccountBankSettingsValue): boolean {
  return [
    EnAccountBankSettingsValue.SettlementRequested,
    EnAccountBankSettingsValue.SettlementSet,
  ].includes(value);
}

export function isMultiCurrenciesMode(value: EnAccountBankSettingsValue): boolean {
  return value === EnAccountBankSettingsValue.C2BSetByMerchant;
}

export function getBankAccountsByValue(settings: IAccountBankSettings): IAccountBank[] {
  const { value, account, accounts } = settings.state;

  switch (value) {
    case EnAccountBankSettingsValue.C2BSetByMerchant: {
      return accounts;
    }
    case EnAccountBankSettingsValue.C2BSetByNoda: {
      return accounts.slice(0, 1);
    }
    default: {
      return [account];
    }
  }
}

export function clearSortCodeValidationError(errors: string[], formControlName: string): string[] {
  if (
    isEqualStrings(formControlName, 'sortCode') &&
    errors.includes('Invalid sort code or account number.')
  ) {
    return [''];
  }

  return errors;
}
