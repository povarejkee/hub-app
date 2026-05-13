import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IResponse } from '@core/interfaces/IResponse';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TWebsitesQuery } from '@core/types/websites.types';
import { ICompany } from '@store/modules/account/interfaces/ICompany';
import { Observable } from 'rxjs';

import { ICountryV2 } from '../locations/interfaces/ICountryV2';
import { IManager } from '../managers/interfaces/IManager';
import { IMerchant } from '../merchants/interfaces/IMerchant';
import {
  IAccountBank,
  IAccountBankCurrencies,
  IAccountBankSettings,
} from './interfaces/IAccountBankSettings';
import { IAccountBankStatementDocumentPutResponse } from './interfaces/IAccountBankStatementDocumentPutResponse';
import { IAccountBankVerify } from './interfaces/IAccountBankVerify';
import { IAccountSaveMerchant } from './interfaces/IAccountSaveMerchant';
import { IWebhookSettings } from './interfaces/IWebhookSettings';

@Injectable()
export class AccountApiService {
  constructor(private http: HttpClient) {}

  public getAccountMerchant(): Observable<IMerchant> {
    return this.http.get<IMerchant>('@/account/merchant');
  }

  public saveMerchant(merchant: IAccountSaveMerchant): Observable<IMerchant> {
    return this.http.post<IMerchant>('@/account/merchant', merchant);
  }

  public editMerchant(candidate: Partial<IMerchant>): Observable<IMerchant> {
    return this.http.put<IMerchant>('@/account/merchant', candidate);
  }

  public getManager(): Observable<IManager> {
    return this.http.get<IManager>('@/account/merchant/manager');
  }

  public getBankAccountSettings(): Observable<IAccountBankSettings> {
    return this.http.get<IAccountBankSettings>(`@/account/merchant/bankaccounts`);
  }

  public getBankAccountCurrency(): Observable<IAccountBankCurrencies> {
    return this.http.get<IAccountBankCurrencies>(`@/account/merchant/bankaccounts/currencies`);
  }

  public sendHelpC2BRequest(): Observable<void> {
    return this.http.post<void>('@/account/merchant/bankaccounts/requesthelp', null);
  }

  public verifyC2BAccounts(accounts: IAccountBank[]): Observable<IAccountBankVerify[]> {
    return this.http.post<IAccountBankVerify[]>('@/v1/bankaccount/verify', accounts);
  }

  public saveC2BAccounts(accounts: IAccountBank[]): Observable<IAccountBankSettings> {
    return this.http.put<IAccountBankSettings>('@/account/merchant/bankaccounts/c2b', { accounts });
  }

  public saveSettlement(account: IAccountBank): Observable<IAccountBankSettings> {
    return this.http.put<IAccountBankSettings>(
      '@/account/merchant/bankaccounts/settlement',
      account,
    );
  }

  public addBankStatementDocument(
    document: FormData,
  ): Observable<IAccountBankStatementDocumentPutResponse> {
    return this.http.put<IAccountBankStatementDocumentPutResponse>(
      '@/account/merchant/bankaccounts/bankStatement',
      document,
    );
  }

  public getWebhookSettings(): Observable<IWebhookSettings> {
    return this.http.get<IWebhookSettings>('@/webhook-settings');
  }

  public saveWebhookSettings(settings: IWebhookSettings): Observable<IWebhookSettings> {
    return this.http.put<IWebhookSettings>('@/webhook-settings', settings);
  }

  public getWebsites(query: TWebsitesQuery): Observable<IResponse<IWebsite>> {
    const params: HttpParams = new HttpParams({ fromObject: query as any });

    return this.http.get<IResponse<IWebsite>>('@/account/websites', { params });
  }

  public saveWebsite(website: IWebsite): Observable<IWebsite> {
    return this.http.post<IWebsite>('@/account/websites', website);
  }

  public deleteWebsite(id: string): Observable<void> {
    return this.http.delete<void>(`@/account/websites/${id}`);
  }

  // Redesign

  public getCompanyInfo(): Observable<ICompany> {
    return this.http.get<ICompany>('@/account/company');
  }

  public editCompanyDetails(company: Partial<ICompany>): Observable<ICompany> {
    return this.http.put<ICompany>('@/account/company', company);
  }

  public getIncorporationCountries(): Observable<ICountryV2[]> {
    return this.http.get<ICountryV2[]>('@/account/company/CompanyDetails/Countries');
  }
}
