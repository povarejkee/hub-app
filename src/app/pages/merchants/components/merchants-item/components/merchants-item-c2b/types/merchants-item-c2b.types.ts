import { TFormMode } from '@core/modules/form/types/form.types';
import { TStepPayload } from '@core/types/view.types';
import { ServiceAction } from '@noda-lib/utils/managers';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';

// * Data types
export type TMerchantsItemC2BDataAction =
  | ServiceAction<'edit-document', IDocument>
  | ServiceAction<'get-settings', IAccountBankSettings>
  | ServiceAction<'save-merchant', IAccountBankSettings>
  | ServiceAction<'save-noda-account', IAccountBankSettings>
  | ServiceAction<'set-document-status', EnDocumentsStatus>
  | ServiceAction<'use-noda-account', IAccountBankSettings>;

//  * View types
export type TMerchantsItemC2BViewAction = ServiceAction<
  'change-step',
  TStepPayload<TMerchantsItemC2BViewStep>
>;
export type TMerchantsItemC2BFormMode = TFormMode | 'help-request';
export type TMerchantsItemC2BViewStep = 'form' | 'settings' | 'start';
export type TMerchantsItemC2BFormType = 'c2b' | 'settlement';
export type TMerchantsItemC2BNotification = {
  date: string;
  title: string;
  description: string;
};
export type TMerchantItemC2BBankStatementModalType = 'comment' | 'decline' | 'edit';

// * Shared Types
export type TMerchantsItemC2BAcceptValue = 'merchant' | 'noda';
