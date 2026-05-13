import { Injectable } from '@angular/core';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { Store, useRootStore } from '@noda-lib/utils/store';
import {
  IComment,
  ICommentAddResponse,
  ICommentGetResponse,
} from '@page/account/types/account.types';
import { IContractHistoryItem } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractHistoryItem';
import { TContractHistoryQuery } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-history.types';
import { MyMerchantsQuery } from '@page/my-merchants/types/my-merchants.types';
import { IContract } from '@store/modules/contract/interfaces/IContract';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantCurrencies } from '@store/modules/merchants/interfaces/IMerchantCurrencies';
import { IMerchantSearch } from '@store/modules/merchants/interfaces/IMerchantSearch';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { TransactionsQuery } from '@store/modules/transactions/types/transactions.store.types';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { IAccountBank, IAccountBankSettings } from '../account/interfaces/IAccountBankSettings';
import { IDocument } from '../documents/interfaces/IDocument';
import { IDocumentsAgreement } from '../documents/interfaces/IDocumentsAgreement';
import { IDocumentsNda } from '../documents/interfaces/IDocumentsNda';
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
import { MerchantsApiService } from './merchants.api.service';
import { MerchantSave } from './models/MerchantSave.model';
import {
  KYCQuery,
  MerchantsQuery,
  TMerchantCountriesBody,
  TMerchantLimitsBody,
} from './types/merchants.types';

@Injectable()
export class MerchantsController {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(private merchantsService: MerchantsApiService) {}

  public fetch(query: MerchantsQuery): Observable<IPaginationData<IMerchant>> {
    return this.merchantsService.fetch(query);
  }

  public getMerchantById(id: string): Observable<IMerchant> {
    this.rootStore.store.reset('merchant');

    return this.merchantsService.getById(id).pipe(
      tap((merchant: IMerchant) => {
        this.rootStore.store.patch({ merchant });
      }),
    );
  }

  public getMerchantsDocuments(
    merchantId: string,
    query: KYCQuery,
  ): Observable<IPaginationData<IDocument>> {
    return this.merchantsService.getMerchantsDocuments(merchantId, query);
  }

  public getMerchantDocumentComments(
    merchantId: string,
    documentId: string,
  ): Observable<ICommentGetResponse> {
    return this.merchantsService.getMerchantDocumentComments(merchantId, documentId).pipe(
      tap((response: ICommentGetResponse) => {
        this.rootStore.store.patch({ comments: response.items });
      }),
    );
  }

  public sendMerchantComment(
    merchantId: string,
    documentId: string,
    comment: IComment,
  ): Observable<ICommentAddResponse> {
    return this.merchantsService.sendMerchantComment(merchantId, documentId, comment);
  }

  public addMerchantDocument(merchantId: string, document: FormData): Observable<IDocument> {
    return this.merchantsService.addMerchantDocument(merchantId, document);
  }

  public editMerchantDocument(
    merchantId: string,
    documentId: string,
    document: IMerchantEditDocument,
  ): Observable<IDocument> {
    return this.merchantsService.editMerchantDocument(merchantId, documentId, document);
  }

  public removeMerchantDocument(merchantId: string, documentId: string): Observable<void> {
    return this.merchantsService.removeMerchantDocument(merchantId, documentId);
  }

  public setMerchantDocumentStatus(
    merchantId: string,
    documentId: string,
    reason: IMerchantSetDocumentStatus,
  ): Observable<IDocument> {
    return this.merchantsService.setMerchantDocumentStatus(merchantId, documentId, reason);
  }

  public sendMerchantDocuments(merchantId: string, documents: FormData): Observable<IDocument[]> {
    return this.merchantsService.sendMerchantDocuments(merchantId, documents);
  }

  public notifyMerchantDocuments(merchantId: string): Observable<void> {
    return this.merchantsService.notifyMerchantDocuments(merchantId);
  }

  public getMerchantTransactions(
    merchantId: string,
    query: TransactionsQuery,
  ): Observable<IPaginationData<ITransaction>> {
    return this.merchantsService.getMerchantTransactions(merchantId, query);
  }

  public getMerchantTransactionById(
    merchantId: string,
    transactionId: string,
  ): Observable<ITransactionDetails> {
    return this.merchantsService.getMerchantTransactionById(merchantId, transactionId);
  }

  public getMerchantTransactionRefunds(
    merchantId: string,
    transactionId: string,
  ): Observable<IPaginationData<ITransactionRefund>> {
    return this.merchantsService.getMerchantTransactionRefunds(merchantId, transactionId);
  }

  public addMerchant(merchant: MerchantSave): Observable<void> {
    return this.merchantsService.addMerchant(merchant);
  }

  public getResellers(query: MyMerchantsQuery): Observable<IPaginationData<IReseller>> {
    return this.merchantsService.getResellers(query);
  }

  public addReseller(candidate: IResellerSave): Observable<IReseller> {
    return this.merchantsService.addReseller(candidate);
  }

  public getResellerInviteLink(): Observable<InviteLink> {
    return this.merchantsService.getResellerInviteLink();
  }

  public getMerchantNda(merchantId: string): Observable<IDocumentsNda> {
    return this.merchantsService.getMerchantNda(merchantId);
  }

  public getMerchantAgreement(merchantId: string): Observable<IDocumentsAgreement> {
    return this.merchantsService.getMerchantAgreement(merchantId);
  }

  public saveAgreement(
    merchantId: string,
    candidate: IMerchantAgreement,
  ): Observable<IMerchantAgreement> {
    return this.merchantsService.saveAgreement(merchantId, candidate);
  }

  public getMerchantCountries(merchantId: string): Observable<TMerchantCountriesBody> {
    return this.merchantsService.getMerchantCountries(merchantId);
  }

  public updateMerchantCountries(
    merchantId: string,
    countries: TMerchantCountriesBody,
  ): Observable<TMerchantCountriesBody> {
    return this.merchantsService.updateMerchantCountries(merchantId, countries);
  }

  public getLimits(merchantId: string): Observable<IMerchantLimits> {
    return this.merchantsService.getLimits(merchantId);
  }

  public saveLimits(merchantId: string, limits: TMerchantLimitsBody): Observable<IMerchantLimits> {
    return this.merchantsService.saveLimits(merchantId, limits);
  }

  public getBankAccountSettings(merchantId: string): Observable<IAccountBankSettings> {
    return this.merchantsService.getBankAccountSettings(merchantId);
  }

  public saveC2BAccounts(
    merchantId: string,
    body: IMerchantBankAccountC2BPutBody,
  ): Observable<IAccountBankSettings> {
    return this.merchantsService.saveC2BAccounts(merchantId, body);
  }

  public saveSettlement(merchantId: string, body: IAccountBank): Observable<IAccountBankSettings> {
    return this.merchantsService.saveSettlement(merchantId, body);
  }

  public saveUseNodaAccount(
    merchantId: string,
    body: IMerchantBankAccountUseNodaPostBody,
  ): Observable<IAccountBankSettings> {
    return this.merchantsService.saveUseNodaAccount(merchantId, body);
  }

  public searchMerchant(value: string): Observable<IMerchantSearch[]> {
    return this.merchantsService.searchMerchant(value);
  }

  public getMerchantCurrencies(merchantId: string): Observable<IMerchantCurrencies> {
    return this.merchantsService.getMerchantCurrencies(merchantId);
  }
}
