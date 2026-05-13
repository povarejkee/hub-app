import { IAccountBankSettings, IAccountBankSettingsState } from '@store/modules/account/interfaces/IAccountBankSettings';

export interface IMerchantUseNodaPostResponse
  extends Pick<
    IAccountBankSettingsState,
    'value' | 'account' | 'helpRequested' | 'helpRequestedOn'
  > {}
