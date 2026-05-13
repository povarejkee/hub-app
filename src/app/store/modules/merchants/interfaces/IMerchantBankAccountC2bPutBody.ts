import { IAccountBankSettings, IAccountBankSettingsState } from '@store/modules/account/interfaces/IAccountBankSettings';

export interface IMerchantBankAccountC2BPutBody
  extends Pick<IAccountBankSettingsState, 'accounts'> {
  createdByNoda: boolean;
}
