import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { IApplication } from '@core/interfaces/IApplication';
import { IRejectReason } from '@core/interfaces/IRejectReason';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TWebsitesQuery } from '@core/types/websites.types';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { TableRowsRequestV2$ } from '@core/ui/table-v2/types/table-v2.types';
import { assign, removeItem, suffix } from '@noda-lib/utils/handlers';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  SignalState,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ICompany } from '@store/modules/account/interfaces/ICompany';
import { TCompanyStatus } from '@store/modules/account/types/account.types';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { IDocumentsNda } from '@store/modules/documents/interfaces/IDocumentsNda';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantAgreement } from '@store/modules/merchants/interfaces/IMerchantAgreement';
import { IMerchantEditDocument } from '@store/modules/merchants/interfaces/IMerchantEditDocument';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';
import { MerchantsApiService } from '@store/modules/merchants/merchants.api.service';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { KYCQuery } from '@store/modules/merchants/types/merchants.types';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';
import { TransactionsQuery } from '@store/modules/transactions/types/transactions.store.types';
import { RootStore } from '@store/store/classes/Store.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { finalize, map, tap } from 'rxjs/operators';

import { MerchantsItemDataFlags } from '../states/merchants-item.data.flags';
import { MerchantsItemDataState } from '../states/merchants-item.data.state';
import { TDocumentForm, TMerchantItemActions, TMIDocument } from '../types/merchants-item.types';

@Injectable()
export class MerchantsItemDataService extends ExtendsFactory(
  SignalState({ flags: MerchantsItemDataFlags, state: MerchantsItemDataState }),
  ServiceManager<TFullManagers, TMerchantItemActions, MerchantsItemDataService>(),
) {
  public merchant$: BehaviorSubject<IMerchant> = new BehaviorSubject(null);
  public document$: BehaviorSubject<IDocument> = new BehaviorSubject(null);
  public transaction$: BehaviorSubject<ITransactionDetails> = new BehaviorSubject(null);
  public nda$: BehaviorSubject<IDocumentsNda> = new BehaviorSubject(null);
  public application$: BehaviorSubject<IApplication> = new BehaviorSubject(null);
  public agreement$: BehaviorSubject<IDocumentsAgreement> = new BehaviorSubject(null);

  private rootStore: Store<RootStore> = useRootStore();

  private company: Signal<ICompany> = this.rootStore.merchantCompany;

  constructor(
    private merchantsApiService: MerchantsApiService,
    private merchantsController: MerchantsController,
  ) {
    super();
  }

  private get merchant(): IMerchant {
    return this.getStreamValue('merchant$');
  }

  public getMerchantById(id: string): void {
    const next = (merchant: IMerchant): void => {
      this.emitToStream('merchant$', merchant);
    };

    this.merchantsController
      .getMerchantById(id)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-get-merchant') });
  }

  public getComments(documentId: string): void {
    const { id: merchantId } = this.getStreamValue('merchant$');

    this.merchantsController
      .getMerchantDocumentComments(merchantId, documentId)
      .pipe(this.untilDestroyedByType('get-comments'))
      .subscribe();
  }

  public getMerchantsDocuments(): TableRowsRequest$<IDocument> {
    return (query: KYCQuery) => {
      return this.merchantsController.getMerchantsDocuments(this.merchant.id, query);
    };
  }

  public addMerchantDocument(document: FormData): void {
    this.setSignalState('flags', 'isAddedDocument', true);

    const next = (newDoc: IDocument): void => {
      this.action(new ServiceAction('add-document', newDoc));
      this.setSignalState('flags', 'isAddedDocument', false);
    };

    this.merchantsController
      .addMerchantDocument(this.merchant.id, document)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public removeDocument(document: IDocument): void {
    this.setSignalState('flags', 'isRemovedDocument', true);

    const removedIds: string[] = this.getSignalState('state', 'removedDocumentIds');
    const addedIds: string[] = removedIds.concat(document.id);

    this.setSignalState('state', 'removedDocumentIds', addedIds);

    const next = (): void => {
      const updateRemovedIds: string[] = removeItem(removedIds, document.id);

      this.setSignalState('flags', 'isRemovedDocument', false);
      this.setSignalState('state', 'removedDocumentIds', updateRemovedIds);
      this.action(new ServiceAction('remove-document', document));
    };

    this.merchantsController
      .removeMerchantDocument(this.merchant.id, document.id)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public editDocument(candidate: IMerchantsSaveDocument): void {
    this.setSignalState('flags', 'isEditedDocument', true);

    const currentDocument: IDocument = this.getStreamValue('document$');

    const next = (document: IDocument): void => {
      this.emitToStream('document$', null);
      this.setSignalState('flags', 'isEditedDocument', false);
      this.action(new ServiceAction('edit-document', document));
    };

    this.merchantsController
      .editMerchantDocument(this.merchant.id, currentDocument.id, candidate)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public setDocumentStatus(candidate: IMerchantSetDocumentStatus, document: IDocument): void {
    const next = (): void => {
      const payload: IDocument = assign(document, candidate);
      this.action(new ServiceAction('set-document-status', payload));
    };

    this.merchantsController
      .setMerchantDocumentStatus(this.merchant.id, document.id, candidate)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public notifyDocuments(): void {
    this.setSignalState('flags', 'isNotifyDocuments', true);

    const next = (): void => {
      this.setSignalState('flags', 'isNotifyDocuments', false);
      this.action(new ServiceAction('notify-document'));
    };

    this.merchantsController
      .notifyMerchantDocuments(this.merchant.id)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public getTransactions(): TableRowsRequest$<ITransaction> {
    return (params: TransactionsQuery) =>
      this.merchantsController.getMerchantTransactions(this.merchant.id, params);
  }

  public getTransactionDetails(transactionId: string): void {
    this.setSignalState('flags', 'isLoadTransactionDetails', true);

    const next = (transaction: ITransactionDetails): void => {
      this.setSignalState('flags', 'isLoadTransactionDetails', false);
      this.emitToStream('transaction$', transaction);
    };

    this.merchantsController
      .getMerchantTransactionById(this.merchant.id, transactionId)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public getTransactionRefunds(): TableRowsRequest$<ITransactionRefund> {
    return () => {
      const transaction: ITransactionDetails = this.getStreamValue('transaction$');

      return this.merchantsController.getMerchantTransactionRefunds(
        this.merchant.id,
        transaction.paymentInfo.transactionId,
      );
    };
  }

  public destroy(): void {
    this.unsubscribe();
    this.resetSignalStates(['state', 'flags']);
    this.resetStreams([
      'merchant$',
      'document$',
      'nda$',
    ]);
    this.rootStore.store.reset('merchantCompany', 'merchant');
  }

  public saveAgreement(candidate: IMerchantAgreement): void {
    this.setSignalState('flags', 'isSavedAgreement', true);

    const next = (response: IMerchantAgreement): void => {
      const agreement: IDocumentsAgreement = this.getStreamValue('agreement$');
      const updatedAgreement: IDocumentsAgreement = assign(agreement, response);

      this.setSignalState('flags', 'isSavedAgreement', false);
      this.emitToStream('agreement$', updatedAgreement);
      this.action(new ServiceAction('save-agreement'));
    };

    this.merchantsController
      .saveAgreement(this.merchant.id, candidate)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public sendDocument(doc: FormData, formType: Exclude<TDocumentForm, 'maf'>): void {
    this.setSignalState('state', 'uploadedDocument', formType);

    const next = ([acceptedDocument]: IDocument[]): void => {
      const streamName: `${Exclude<TDocumentForm, 'application'>}$` = suffix(
        formType,
        '$',
      ) as `${Exclude<TDocumentForm, 'application'>}$`;

      const document: Exclude<TMIDocument, IApplication> = this.applyDocumentChanges(
        acceptedDocument,
        formType,
      ) as Exclude<TMIDocument, IApplication>;

      this.emitToStream(streamName, document);
      this.setSignalState('state', 'uploadedDocument', null);
      this.action(new ServiceAction('send-document', document));
    };

    this.merchantsController
      .sendMerchantDocuments(this.merchant.id, doc)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  private applyDocumentChanges(
    document: IApplication | IDocument,
    formType: TDocumentForm,
  ): TMIDocument {
    switch (formType) {
      case 'agreement': {
        const agreement: IDocumentsAgreement = this.getStreamValue('agreement$');

        return { ...agreement, document: document as IDocument };
      }
      default: {
        return document;
      }
    }
  }

  public getMerchantAgreement(): void {
    this.merchantsController
      .getMerchantAgreement(this.merchant.id)
      .pipe(this.untilDestroyed())
      .subscribe((agreement: IDocumentsAgreement): void => {
        this.emitToStream('agreement$', agreement);
      });
  }

  public getMerchantNda(): void {
    this.merchantsController
      .getMerchantNda(this.merchant.id)
      .pipe(this.untilDestroyed())
      .subscribe((nda: IDocumentsNda): void => {
        this.emitToStream('nda$', nda);
      });
  }

  public getMerchantApplication(): void {
    const next = (application: IApplication): void => {
      this.emitToStream('application$', application);
      this.action(new ServiceAction('get-application', application));
    };

    this.merchantsApiService
      .getMerchantApplication(this.merchant.id)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-get-application') });
  }

  public approveApplication(): void {
    this.setSignalState('flags', 'isAcceptedApplication', true);

    const next = (acceptedApplication: IApplication): void => {
      this.emitToStream('application$', acceptedApplication);
      this.setSignalState('flags', 'isAcceptedApplication', false);
      this.action(new ServiceAction('approve-application', acceptedApplication));
    };

    this.merchantsApiService
      .approveApplication(this.merchant.id)
      .pipe(this.untilDestroyed())
      .subscribe({ next });
  }

  public rejectApplication(rejectReason: IRejectReason): void {
    this.setSignalState('state', 'declinedDocument', 'application');

    const next = (application: IApplication): void => {
      this.emitToStream('application$', application);
      this.setSignalState('state', 'declinedDocument', null);
      this.action(new ServiceAction('reject-application', application));
    };

    this.merchantsApiService
      .rejectApplication(this.merchant.id, rejectReason)
      .pipe(this.untilDestroyed())
      .subscribe({ next });
  }

  public changeApplicationRejectReason(rejectReason: IRejectReason): void {
    this.setSignalState('state', 'editedDocument', 'application');

    const next = (editedApplication: IApplication): void => {
      this.emitToStream('application$', editedApplication);
      this.setSignalState('state', 'editedDocument', null);
      this.action(new ServiceAction('edit-application', editedApplication));
    };

    this.merchantsApiService
      .changeApplicationRejectReason(this.merchant.id, rejectReason)
      .pipe(this.untilDestroyed())
      .subscribe({ next });
  }

  public getFormDocument(formType: TDocumentForm): IApplication | IDocument {
    const streamName = suffix(formType, '$') as `${TDocumentForm}$`;
    const form: TMIDocument = this.getStreamValue(streamName);

    switch (formType) {
      case 'nda': {
        return form as IDocumentsNda;
      }
      case 'application': {
        return form as IApplication;
      }
      case 'agreement': {
        return (form as IDocumentsAgreement).document;
      }
    }
  }

  public declineDocumentModal(reason: IMerchantSetDocumentStatus, formType: TDocumentForm): void {
    this.setSignalState('state', 'declinedDocument', formType);
    const streamName: `${TDocumentForm}$` = suffix(formType, '$') as `${TDocumentForm}$`;

    const document: IDocument = this.getFormDocument(formType) as IDocument;

    const next = (): void => {
      const updateDocument: IDocument = assign(document, reason);
      const updateForm: TMIDocument = this.applyDocumentChanges(updateDocument, formType);

      this.emitToStream(streamName, updateForm);
      this.setSignalState('state', 'declinedDocument', null);
      this.action(new ServiceAction('decline-document', updateDocument));
    };

    this.merchantsController
      .setMerchantDocumentStatus(this.merchant.id, document.id, reason)
      .pipe(this.untilDestroyed())
      .subscribe({ next });
  }

  public editDocumentModal(candidate: IMerchantEditDocument, formType: TDocumentForm): void {
    this.setSignalState('state', 'editedDocument', formType);

    const currentDocument: IDocument = this.getFormDocument(formType) as IDocument;

    const next = (document: IDocument): void => {
      const streamName: `${TDocumentForm}$` = suffix(formType, '$') as `${TDocumentForm}$`;
      const updateForm: TMIDocument = this.applyDocumentChanges(document, formType);

      this.emitToStream(streamName, updateForm);
      this.setSignalState('state', 'editedDocument', null);
      this.action(new ServiceAction('edit-document', document));
    };

    this.merchantsController
      .editMerchantDocument(this.merchant.id, currentDocument.id, candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next });
  }

  public getWebsites(): TableRowsRequestV2$<IWebsite> {
    return (query: TWebsitesQuery) => {
      return this.merchantsApiService.getWebsites(this.merchant.id, query).pipe(
        map(({ items }) => items),
        this.untilDestroyed(),
      );
    };
  }

  public addWebsite(website: IWebsite): void {
    const { id: merchantId }: IMerchant = this.getStreamValue('merchant$');

    this.setSignalState('flags', 'isWebsiteLoading', true);

    const next = (addedWebsite: IWebsite): void => {
      this.setSignalState('flags', 'isWebsiteLoading', false);
      this.action(new ServiceAction('add-website', addedWebsite));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isWebsiteLoading', false);
      this.onError('error-add-website')(e);
    };

    this.merchantsApiService
      .saveWebsite(merchantId, website)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public updateWebsiteStatus(candidate: IWebsite): void {
    const { id: merchantId }: IMerchant = this.getStreamValue('merchant$');
    const { id: websiteId, status, comment }: IWebsite = candidate;

    this.setSignalState('flags', 'isWebsiteEditing', true);

    const next = (updatedSite: IWebsite): void => {
      this.setSignalState('flags', 'isWebsiteEditing', false);
      this.action(new ServiceAction('update-website-status', updatedSite));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isWebsiteEditing', false);
      this.onError('error-update-website-status', null, candidate)(e);
    };

    this.merchantsApiService
      .updateWebsiteStatus(merchantId, websiteId, { status, comment })
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public deleteWebsite(website: IWebsite): void {
    const { id: merchantId }: IMerchant = this.getStreamValue('merchant$');

    const next = (): void => {
      this.action(new ServiceAction('delete-website', website));
    };

    this.merchantsApiService
      .deleteWebsite(merchantId, website.id)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-delete-website') });
  }

  // Redesign

  public getCompanyInfoById(id: string): void {
    const next = (): void => {
      this.action(new ServiceAction('get-company'));
    };

    this.merchantsApiService
      .getCompanyInfoById(id)
      .pipe(
        this.untilDestroyed(),
        tap((merchantCompany: ICompany): void => {
          this.rootStore.store.patch({ merchantCompany });
        }),
      )
      .subscribe({ next });
  }

  public editCompanyInfo(merchantId: string, company: Partial<ICompany>): void {
    this.setSignalState('flags', 'isEditedCompany', true);

    const next = (editedCompany: ICompany): void => {
      this.setSignalState('flags', 'isEditedCompany', false);
      this.action(new ServiceAction('edit-company', editedCompany));

      // to update merchant data (for other pages during the redesign)
      const merchant: IMerchant = this.rootStore.store.get('merchant');
      const updatedMerchant: IMerchant = { ...merchant, name: editedCompany.companyDetails.name };

      this.emitToStream('merchant$', updatedMerchant);
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isEditedCompany', false);
      this.onError('error-edit-company')(e);
    };

    this.merchantsApiService
      .editCompanyInfoById(merchantId, company)
      .pipe(
        this.untilDestroyed(),
        tap((merchantCompany: ICompany): void => {
          this.rootStore.store.patch({ merchantCompany });
        }),
      )
      .subscribe({ next, error });
  }

  public setCompanyDetailsStatus(status: TCompanyStatus): void {
    this.setSignalState('flags', 'isChangedStatus', true);

    const next = (): void => {
      const { companyDetails } = this.company();
      const updatedCompany: ICompany = {
        ...this.company(),
        companyDetails: { ...companyDetails, status },
      };

      this.rootStore.store.patch({ merchantCompany: updatedCompany });
      this.setSignalState('flags', 'isChangedStatus', false);
      this.action(new ServiceAction('set-status', status));
    };

    this.merchantsApiService
      .setStatus(this.merchant.id, status)
      .pipe(
        this.untilDestroyed(),
        finalize(() => this.detectChanges('default')),
      )
      .subscribe({ next });
  }

  public getIncorporationCountries(): Observable<ICountryV2[]> {
    return this.merchantsApiService.getIncorporationCountries(this.merchant.id);
  }
}
