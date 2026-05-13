import { FormControl } from '@angular/forms';
import { IApplication } from '@core/interfaces/IApplication';
import { IOption } from '@core/interfaces/IOption';
import { IWebsite } from '@core/interfaces/IWebsite';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { RequestError, ServiceAction, TErrorEvent } from '@noda-lib/utils/managers';
import { AccountDB } from '@page/account/db/account.db';
import { ILegalDocsAdd } from '@page/account/interfaces/ILegalDocsAdd';
import { IAccountSaveMerchant } from '@store/modules/account/interfaces/IAccountSaveMerchant';
import { TIndustryType } from '@store/modules/account/types/account.types';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsMaf } from '@store/modules/documents/interfaces/IDocumentsMaf';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

export type TAccountMerchantControlOption = IOption<
  [],
  {
    controlName: keyof IAccountSaveMerchant & keyof IMerchant;
    label: string;
    mask: string;
    type: string;
    disabled?: boolean;
    parser?: (m: IMerchant) => string;
    required?: boolean;
    saveParser?: (formValue: Partial<IAccountSaveMerchant>) => Partial<IAccountSaveMerchant>;
    suffix?: string;
  }
>;

export type TAccountFileJSON = { id: string };
export type TMafMember = IDocumentsMaf['members'][number];
export type TAccountActionError = RequestError<TErrorEvent<TAccountAction['type']>, any>;
export type TAccountAction =
  | ServiceAction<'add-document', IDocument>
  | ServiceAction<'add-website' | 'delete-website', IWebsite>
  | ServiceAction<'delete-document', string>
  | ServiceAction<'edit-company'>
  | ServiceAction<'get-application', IApplication[]>
  | ServiceAction<'get-comments', IComment[]>
  | ServiceAction<'get-merchant', IMerchant>
  | ServiceAction<'send-comment', ICommentAddResponse>
  | ServiceAction<'send-documents', IDocument[]>;

export type TShopsQuery = IPage;

export type TAccountNavOption = IOption<['url', 'title']>;

export type TCommentsModalMode = 'default' | 'view-only';

export type TFromPage = 'merchant-item' | 'my-account';

export type TAccountMerchantForm = {
  countrycode: FormControl<string>;
  industryType: FormControl<TIndustryType>;
  name: FormControl<string>;
  registrationNumber: FormControl<string>;
};

export type TAccountShopAddForm = {
  category: FormControl<string>;
  name: FormControl<string>;
  url: FormControl<string>;
};

export type TAccountLegalDocsAddForm = {
  [K in keyof ILegalDocsAdd]: FormControl<ILegalDocsAdd[K]>;
};

//  TODO перенести из этого файла
export interface IComment {
  text: string;
  date?: Date;
  fileName?: string;
}

export interface ICommentAddResponse extends IComment {
  commentAllowed: boolean;
  commentsCount: number;
  documentId: string;
}

export interface ICommentGetResponse {
  items: IComment[];
  total: number;
}

export type TCompanyAsyncValidationProperties = typeof AccountDB.company.asyncValidationProperties;
