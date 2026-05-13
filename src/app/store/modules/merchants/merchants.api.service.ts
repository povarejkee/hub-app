import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IApplication } from '@core/interfaces/IApplication';
import { IRejectReason } from '@core/interfaces/IRejectReason';
import { IResponse } from '@core/interfaces/IResponse';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TWebsitesQuery } from '@core/types/websites.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import {
  IComment,
  ICommentAddResponse,
  ICommentGetResponse,
} from '@page/account/types/account.types';
import { MyMerchantsQuery } from '@page/my-merchants/types/my-merchants.types';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { ICompany } from '@store/modules/account/interfaces/ICompany';
import { TCompanyStatus } from '@store/modules/account/types/account.types';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantCurrencies } from '@store/modules/merchants/interfaces/IMerchantCurrencies';
import { IMerchantSearch } from '@store/modules/merchants/interfaces/IMerchantSearch';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { TransactionsQuery } from '@store/modules/transactions/types/transactions.store.types';
import { Observable } from 'rxjs';

import { IDocument } from '../documents/interfaces/IDocument';
import { IDocumentsAgreement } from '../documents/interfaces/IDocumentsAgreement';
import { IDocumentsNda } from '../documents/interfaces/IDocumentsNda';
import { ICountryV2 } from '../locations/interfaces/ICountryV2';
import { ITransactionRefund } from '../transactions/interfaces/ITransactionRefund';
import { IMerchantAgreement } from './interfaces/IMerchantAgreement';
import { IMerchantBankAccountC2BPutBody } from './interfaces/IMerchantBankAccountC2bPutBody';
import { IMerchantBankAccountUseNodaPostBody } from './interfaces/IMerchantBankAccountUseNodaPostBody';
import { IMerchantEditDocument } from './interfaces/IMerchantEditDocument';
import { IMerchantLimits } from './interfaces/IMerchantLimits';
import { IMerchantSetDocumentStatus } from './interfaces/IMerchantSetDocumentStatus';
import { InviteLink } from './interfaces/InviteLink';
import { IReseller } from './interfaces/IReseller';
import { IResellerSave } from './interfaces/IResellerSave';
import { MerchantSave } from './models/MerchantSave.model';
import {
  KYCQuery,
  MerchantsQuery,
  TMerchantCountriesBody,
  TMerchantLimitsBody,
} from './types/merchants.types';

@Injectable()
export class MerchantsApiService {
  constructor(private http: HttpClient) {}

  public fetch(query: MerchantsQuery): Observable<IPaginationData<IMerchant>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<IMerchant>>(`@/merchants`, {
      params,
    });
  }

  public getById(merchantId: string): Observable<IMerchant> {
    return this.http.get<IMerchant>(`@/merchants/${merchantId}`);
  }

  public getMerchantsDocuments(
    merchantId: string,
    params: KYCQuery,
  ): Observable<IPaginationData<IDocument>> {
    return this.http.get<IPaginationData<IDocument>>(`@/merchants/${merchantId}/documents`, {
      params: toHttpParams(params),
    });
  }

  public getMerchantDocumentComments(
    merchantId: string,
    documentId: string,
  ): Observable<ICommentGetResponse> {
    return this.http.get<ICommentGetResponse>(
      `@/merchants/${merchantId}/documents/${documentId}/comments`,
    );
  }

  public sendMerchantComment(
    merchantId: string,
    documentId: string,
    comment: IComment,
  ): Observable<ICommentAddResponse> {
    return this.http.post<ICommentAddResponse>(
      `@/merchants/${merchantId}/documents/${documentId}/comments`,
      comment,
    );
  }

  public addMerchantDocument(merchantId: string, document: FormData): Observable<IDocument> {
    return this.http.post<IDocument>(`@/merchants/${merchantId}/documents`, document);
  }

  public editMerchantDocument(
    merchantId: string,
    documentId: string,
    document: IMerchantEditDocument,
  ): Observable<IDocument> {
    return this.http.put<IDocument>(`@/merchants/${merchantId}/documents/${documentId}`, document);
  }

  public removeMerchantDocument(merchantId: string, documentId: string): Observable<void> {
    return this.http.delete<void>(`@/merchants/${merchantId}/documents/${documentId}`);
  }

  public setMerchantDocumentStatus(
    merchantId: string,
    documentId: string,
    reason: IMerchantSetDocumentStatus,
  ): Observable<IDocument> {
    return this.http.put<IDocument>(
      `@/merchants/${merchantId}/documents/${documentId}/status`,
      reason,
    );
  }

  public sendMerchantDocuments(merchantId: string, documents: FormData): Observable<IDocument[]> {
    return this.http.put<IDocument[]>(`@/merchants/${merchantId}/documents`, documents);
  }

  public notifyMerchantDocuments(merchantId: string): Observable<void> {
    return this.http.post<void>(`@/merchants/${merchantId}/documents/notify`, null);
  }

  public getMerchantTransactions(
    merchantId: string,
    query: TransactionsQuery,
  ): Observable<IPaginationData<ITransaction>> {
    const params: HttpParams = new HttpParams({
      fromObject: query as any,
    });

    return this.http.get<IPaginationData<ITransaction>>(`@/merchants/${merchantId}/transactions`, {
      params,
    });
  }

  public getMerchantTransactionById(
    merchantId: string,
    transactionId: string,
  ): Observable<ITransactionDetails> {
    return this.http.get<ITransactionDetails>(
      `@/merchants/${merchantId}/transactions/${transactionId}`,
    );
  }

  public getMerchantTransactionRefunds(
    merchantId: string,
    transactionId: string,
  ): Observable<IPaginationData<ITransactionRefund>> {
    return this.http.get<IPaginationData<ITransactionRefund>>(
      `@/merchants/${merchantId}/transactions/${transactionId}/refunds`,
    );
  }

  public addMerchant(merchant: MerchantSave): Observable<void> {
    return this.http.post<void>(`@/merchants`, merchant);
  }

  public getResellers(query: MyMerchantsQuery): Observable<IPaginationData<IReseller>> {
    const params = new HttpParams({ fromObject: query } as any);

    return this.http.get<IPaginationData<IReseller>>('@/merchants/resellers', {
      params,
    });
  }

  public addReseller(candidate: IResellerSave): Observable<IReseller> {
    return this.http.post<IReseller>('@/merchants/resellers', candidate);
  }

  public getResellerInviteLink(): Observable<InviteLink> {
    return this.http.get<InviteLink>('@/merchants/resellers/invite-link');
  }

  public getMerchantApplication(merchantId: string): Observable<IApplication> {
    return this.http.get<IApplication>(`@/merchants/${merchantId}/application`);
  }

  public getMerchantNda(merchantId: string): Observable<IDocumentsNda> {
    return this.http.get<IDocumentsNda>(`@/merchants/${merchantId}/documents/nda`);
  }

  public getMerchantAgreement(merchantId: string): Observable<IDocumentsAgreement> {
    return this.http.get<IDocumentsAgreement>(`@/merchants/${merchantId}/documents/agreement`);
  }

  public approveApplication(merchantId: string): Observable<IApplication> {
    return this.http.post<IApplication>(`@/merchants/${merchantId}/application/approve`, null);
  }

  public rejectApplication(
    merchantId: string,
    rejectReason: IRejectReason,
  ): Observable<IApplication> {
    return this.http.post<IApplication>(
      `@/merchants/${merchantId}/application/reject`,
      rejectReason,
    );
  }

  public changeApplicationRejectReason(
    merchantId: string,
    rejectReason: IRejectReason,
  ): Observable<IApplication> {
    return this.http.post<IApplication>(
      `@/merchants/${merchantId}/application/changeRejectReason`,
      rejectReason,
    );
  }

  public saveAgreement(
    merchantId: string,
    candidate: IMerchantAgreement,
  ): Observable<IMerchantAgreement> {
    return this.http.put<IMerchantAgreement>(
      `@/merchants/${merchantId}/documents/agreement`,
      candidate,
    );
  }

  public getMerchantCountries(merchantId: string): Observable<TMerchantCountriesBody> {
    return this.http.get<TMerchantCountriesBody>(`@/merchants/${merchantId}/countries`);
  }

  public updateMerchantCountries(
    merchantId: string,
    countries: TMerchantCountriesBody,
  ): Observable<TMerchantCountriesBody> {
    return this.http.put<TMerchantCountriesBody>(`@/merchants/${merchantId}/countries`, countries);
  }

  public getLimits(merchantId: string): Observable<IMerchantLimits> {
    return this.http.get<IMerchantLimits>(`@/merchants/${merchantId}/limits`);
  }

  public saveLimits(merchantId: string, limits: TMerchantLimitsBody): Observable<IMerchantLimits> {
    return this.http.put<IMerchantLimits>(`@/merchants/${merchantId}/limits`, limits);
  }

  public getBankAccountSettings(merchantId: string): Observable<IAccountBankSettings> {
    return this.http.get<IAccountBankSettings>(`@/merchants/${merchantId}/bankaccounts`);
  }

  public saveC2BAccounts(
    merchantId: string,
    body: IMerchantBankAccountC2BPutBody,
  ): Observable<IAccountBankSettings> {
    return this.http.put<IAccountBankSettings>(`@/merchants/${merchantId}/bankaccounts/c2b`, body);
  }

  public saveSettlement(
    merchantId: string,
    candidate: IAccountBank,
  ): Observable<IAccountBankSettings> {
    return this.http.put<IAccountBankSettings>(
      `@/merchants/${merchantId}/bankaccounts/settlement`,
      candidate,
    );
  }

  public saveUseNodaAccount(
    merchantId: string,
    body: IMerchantBankAccountUseNodaPostBody,
  ): Observable<IAccountBankSettings> {
    return this.http.post<IAccountBankSettings>(
      `@/merchants/${merchantId}/bankaccounts/usenodaaccount`,
      body,
    );
  }

  public searchMerchant(value: string): Observable<IMerchantSearch[]> {
    return this.http.get<IMerchantSearch[]>('@/merchants/search', {
      params: toHttpParams({ name: value }),
    });
  }

  public getMerchantCurrencies(merchantId: string): Observable<IMerchantCurrencies> {
    return this.http.get<IMerchantCurrencies>(`@/merchants/${merchantId}/bankaccounts/currencies`);
  }

  public getWebsites(merchantId: string, query: TWebsitesQuery): Observable<IResponse<IWebsite>> {
    const params: HttpParams = new HttpParams({
      fromObject: query as any,
    });

    return this.http.get<IResponse<IWebsite>>(`@/merchants/${merchantId}/websites`, {
      params,
    });
  }

  public saveWebsite(merchantId: string, website: IWebsite): Observable<IWebsite> {
    return this.http.post<IWebsite>(`@/merchants/${merchantId}/websites`, website);
  }

  public deleteWebsite(merchantId: string, websiteId: string): Observable<void> {
    return this.http.delete<void>(`@/merchants/${merchantId}/websites/${websiteId}`);
  }

  // Redesign

  public updateWebsiteStatus(
    merchantId: string,
    websiteId: string,
    body: Partial<IWebsite>,
  ): Observable<IWebsite> {
    return this.http.post<IWebsite>(`@/merchants/${merchantId}/websites/${websiteId}/status`, body);
  }

  public getCompanyInfoById(companyId: string): Observable<ICompany> {
    return this.http.get<ICompany>(`@/merchants/${companyId}/company`);
  }

  public editCompanyInfoById(companyId: string, company: Partial<ICompany>): Observable<ICompany> {
    return this.http.put<ICompany>(`@/merchants/${companyId}/company`, company);
  }

  public setStatus(merchantId: string, status: TCompanyStatus): Observable<void> {
    return this.http.put<void>(`@/merchants/${merchantId}/${status}`, null);
  }

  public getIncorporationCountries(merchantId: string): Observable<ICountryV2[]> {
    return this.http.get<ICountryV2[]>(
      `@/merchants/${merchantId}/company/CompanyDetails/Countries`,
    );
  }
}
