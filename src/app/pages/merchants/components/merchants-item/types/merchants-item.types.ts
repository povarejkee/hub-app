import { IApplication } from '@core/interfaces/IApplication';
import { IOption } from '@core/interfaces/IOption';
import { IWebsite } from '@core/interfaces/IWebsite';
import { RequestError, ServiceAction, TErrorEvent } from '@noda-lib/utils/managers';
import { Store } from '@noda-lib/utils/store';
import { MerchantsItemDB } from '@page/merchants/components/merchants-item/db';
import { IAccountSaveMerchant } from '@store/modules/account/interfaces/IAccountSaveMerchant';
import { ICompany } from '@store/modules/account/interfaces/ICompany';
import { TCompanyStatus } from '@store/modules/account/types/account.types';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { IDocumentsNda } from '@store/modules/documents/interfaces/IDocumentsNda';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';

export type TMerchantItemActions =
  | ServiceAction<
      'approve-application' | 'edit-application' | 'get-application' | 'reject-application',
      IApplication
    >
  | ServiceAction<
      | 'accept-document'
      | 'add-document'
      | 'decline-document'
      | 'edit-document'
      | 'get-comments'
      | 'remove-document'
      | 'set-document-status',
      IDocument
    >
  | ServiceAction<'add-website' | 'delete-website' | 'update-website-status', IWebsite>
  | ServiceAction<'edit-company', ICompany>
  | ServiceAction<'edit-merchant', IMerchant>
  | ServiceAction<'get-company'>
  | ServiceAction<'get-merchant', IMerchant>
  | ServiceAction<'notify-document'>
  | ServiceAction<'save-agreement'>
  | ServiceAction<'send-document', IDocumentsAgreement | IDocumentsNda>
  | ServiceAction<'set-status', TCompanyStatus>;

export type TMerchantItemActionsError = RequestError<
  TErrorEvent<TMerchantItemActions['type']>,
  any
>;

export type TMerchantItemControlOption = IOption<
  [],
  {
    controlName: keyof IAccountSaveMerchant & keyof IMerchant;
    type: string;
    label: string;
    suffix?: string;
    autocomplete?: string;
    parser?: (m: IMerchant) => string;
    required?: boolean;
  }
>;

export type TLoadingStatusType = 'accept' | 'any' | 'decline';
export type TMerchantsDocumentsModal = 'add' | 'comments' | 'decline' | 'edit';

export type TDocumentForm = 'agreement' | 'application' | 'nda';
export type TMIDocument = IApplication | IDocumentsAgreement | IDocumentsNda;

export type TFilterMerchantOptionsFunction = (
  options: IOption<['title', 'url']>[],
  store: Store<RootStore>,
) => IOption<['title', 'url']>[];

export type TCompanyAsyncValidationProperties =
  typeof MerchantsItemDB.company.asyncValidationProperties;
