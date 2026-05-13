import { TStepPayload } from '@core/types/view.types';
import { ServiceAction, RequestError, TErrorEvent } from '@noda-lib/utils/managers';
import { IComment } from '@page/account/types/account.types';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';
import { IAccountBankStatementDocumentPutResponse } from '@store/modules/account/interfaces/IAccountBankStatementDocumentPutResponse';

import { AccountC2BNotification } from '../models/AccountC2BNotification.model';

export type TAccountC2BDataActions =
  | ServiceAction<
      'get-settings' | 'save-settlement' | 'send-c2b-help-request',
      IAccountBankSettings
    >
  | ServiceAction<'add-bank-statement-document', IAccountBankStatementDocumentPutResponse>
  | ServiceAction<'send-bank-statement-comment', IComment>;

export type TAccountC2BDataActionError = RequestError<
  TErrorEvent<TAccountC2BDataActions['type']>,
  any
>;

export type TAccountC2BViewActions = ServiceAction<'change-step', TStepPayload<TAccountC2BStep>>;
export type TAccountC2BSettingsMode = 'currencies' | 'merchant' | 'noda';
export type TAccountC2BStep = 'currencies' | 'settings' | 'settlement' | 'start' | 'waiting';
export type TAccountC2BNotificationsMap = Record<'accepted' | 'waiting', AccountC2BNotification>;

export type TAccountC2BRadioBtnParams = {
  actionText: string;
  contentDescription: string;
  actionLocator: string;
};
