import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IApplication } from '@core/interfaces/IApplication';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TWebsitesQuery } from '@core/types/websites.types';
import { TableRowsRequestV2$ } from '@core/ui/table-v2/types/table-v2.types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountApiService } from '@store/modules/account/account.api.service';
import { ICompany } from '@store/modules/account/interfaces/ICompany';
import { DocumentsApiService } from '@store/modules/documents/documents.api.service';
import { DocumentsController } from '@store/modules/documents/documents.controller';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { RootStore } from '@store/store/classes/Store.model';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { AccountDataFlags } from '../states/account.data.flags';
import { AccountDataState } from '../states/account.data.state';
import { IComment, ICommentAddResponse, TAccountAction, TFromPage } from '../types/account.types';

@Injectable()
export class AccountDataService extends ExtendsFactory(
  State({
    flags: AccountDataFlags,
    state: AccountDataState,
  }),
  ServiceManager<TFullManagers, TAccountAction, AccountDataService>(),
) {
  public currentDocument$: BehaviorSubject<IDocument> = new BehaviorSubject(null);

  private rootStore: Store<RootStore> = useRootStore();

  constructor(
    private accountApiService: AccountApiService,
    private documentsController: DocumentsController,
    private documentsApiService: DocumentsApiService,
    private merchantsController: MerchantsController,
  ) {
    super();
  }

  public getDocuments(params: IPage): Observable<IPaginationData<IDocument>> {
    return this.documentsController.getDocuments(params);
  }

  public sendDocuments(from: TFromPage, documents: FormData, merchantId: string): void {
    const next = (response: IDocument[]): void => {
      this.action(new ServiceAction('send-documents', response));
    };

    switch (from) {
      case 'my-account':
        this.documentsController
          .sendDocuments(documents)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-send-documents') });
        break;

      case 'merchant-item':
        this.merchantsController
          .sendMerchantDocuments(merchantId, documents)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-send-documents') });
        break;
    }
  }

  public addDocument(from: TFromPage, document: FormData, merchantId: string): void {
    this.setState('flags', 'isSavedDocuments', true);

    const next = (response: IDocument): void => {
      this.setState('flags', 'isSavedDocuments', false);
      this.action(new ServiceAction('add-document', response));
    };

    switch (from) {
      case 'my-account':
        this.documentsController
          .addDocument(document)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-add-document') });
        break;

      case 'merchant-item':
        this.merchantsController
          .addMerchantDocument(merchantId, document)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-add-document') });
        break;
    }
  }

  public deleteDocument(documentId: string, from: TFromPage, merchantId: string): void {
    this.setState('flags', 'isLoadingDeletion', true);

    const next = (): void => {
      this.setState('flags', 'isLoadingDeletion', false);
      this.action(new ServiceAction('delete-document', documentId));
    };

    switch (from) {
      case 'my-account':
        this.documentsController
          .deleteDocument(documentId)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-delete-document') });
        break;

      case 'merchant-item':
        this.merchantsController
          .removeMerchantDocument(merchantId, documentId)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-delete-document') });
        break;
    }
  }

  public getComments(documentId: string): void {
    this.documentsController
      .getComments(documentId)
      .pipe(this.untilDestroyedByType('get-comments'))
      .subscribe();
  }

  public sendComment(
    merchantId: string,
    documentId: string,
    comment: IComment,
    from: TFromPage,
  ): void {
    this.setState('flags', 'isSendingComment', true);

    const next = (response: ICommentAddResponse): void => {
      this.setState('flags', 'isSendingComment', false);
      this.action(new ServiceAction('send-comment', response));
    };

    switch (from) {
      case 'my-account':
        this.documentsController
          .sendComment(documentId, comment)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-send-comment') });
        break;

      case 'merchant-item':
        this.merchantsController
          .sendMerchantComment(merchantId, documentId, comment)
          .pipe(this.untilDestroyed())
          .subscribe({ next, error: this.onError('error-send-comment') });
        break;
    }
  }

  public getWebsites(): TableRowsRequestV2$<IWebsite> {
    return (query: TWebsitesQuery) => {
      return this.accountApiService.getWebsites(query).pipe(
        map(({ items }) => items),
        this.untilDestroyed(),
      );
    };
  }

  public addWebsite(candidate: IWebsite): void {
    this.setState('flags', 'isWebsiteLoading', true);

    const next = (website: IWebsite): void => {
      this.setState('flags', 'isWebsiteLoading', false);
      this.action(new ServiceAction('add-website', website));
    };

    this.accountApiService
      .saveWebsite(candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-add-website') });
  }

  public deleteWebsite(website: IWebsite): void {
    const next = (): void => {
      this.action(new ServiceAction('delete-website', website));
    };

    this.accountApiService
      .deleteWebsite(website.id)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-delete-website') });
  }

  public destroy(): void {
    this.resetStates(['state', 'flags']);
    this.unsubscribe();
  }

  // Redesign

  public getCompanyInfo(): void {
    this.accountApiService
      .getCompanyInfo()
      .pipe(
        this.untilDestroyed(),
        tap((company: ICompany) => {
          this.rootStore.store.patch({ company });
        }),
      )
      .subscribe();
  }

  public editCompanyInfo(candidate: Partial<ICompany>): void {
    this.setState('flags', 'isEditedCompany', true);

    const next = (company: ICompany): void => {
      this.setState('flags', 'isEditedCompany', false);
      this.action(new ServiceAction('edit-company'));

      // to update accountMerchant data (for other pages during the redesign)
      const accountMerchant: IMerchant = this.rootStore.store.get('accountMerchant');
      const updatedAccountMerchant: IMerchant = {
        ...accountMerchant,
        name: company.companyDetails.name,
      };

      this.rootStore.store.patch({ accountMerchant: updatedAccountMerchant });
    };

    const error = (e: HttpErrorResponse): void => {
      this.setState('flags', 'isEditedCompany', false);
      this.onError('error-edit-company')(e);
    };

    this.accountApiService
      .editCompanyDetails(candidate)
      .pipe(
        this.untilDestroyed(),
        tap((company: ICompany): void => {
          this.rootStore.store.patch({ company });
        }),
      )
      .subscribe({ next, error });
  }

  public getApplication(): void {
    const next = (application: IApplication[]): void => {
      this.action(new ServiceAction('get-application', application));
    };

    this.documentsApiService
      .getApplication()
      .pipe(
        map(application => [application]),
        this.untilDestroyed(),
      )
      .subscribe({ next, error: this.onError('error-get-application') });
  }
}
