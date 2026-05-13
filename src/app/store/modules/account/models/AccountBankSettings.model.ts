import { TEnumKeys } from '@noda-lib/utils/types';
import { EnAccountBankSettingsValue } from '../enums/account.enums';
import {
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '../interfaces/IAccountBankSettings';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';

export class AccountBankSettings implements IAccountBankSettings {
  public state: IAccountBankSettingsState = {
    value: EnAccountBankSettingsValue.NotSet,
    helpRequested: false,
    helpRequestedOn: null,
    name: 'NoSet' as TEnumKeys<typeof EnAccountBankSettingsValue>,
    account: null,
    accounts: null,
  }

  public bankStatement: IDocument = {
    commentAllowed: false,
    commentsCount: null,
    deleteAllowed: false,
    description: null,
    fileName: null,
    id: null,
    name: null,
    rejectReason: null,
    status: null,
    url: null,
  };

  constructor(settings: Partial<IAccountBankSettings> = null) {
    Object.assign(this, settings)
  }

  public setState(state: Partial<IAccountBankSettingsState> = {}) {
    Object.assign(this.state, state);
  }

  public setBankStatement(statement: Partial<IDocument> = {}) {
    Object.assign(this.bankStatement, statement);
  }
}
