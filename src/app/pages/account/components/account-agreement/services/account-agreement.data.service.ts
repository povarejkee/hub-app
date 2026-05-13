import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { DocumentsController } from '@store/modules/documents/documents.controller';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { IDocumentsMaf } from '@store/modules/documents/interfaces/IDocumentsMaf';
import { BehaviorSubject } from 'rxjs';

import { AccountAgreementDataFlags } from '../states/account-agreement.data.flags';
import { TAccountDocumentsAgreementAction } from '../types/account-agreement.types';

@Injectable()
export class AccountAgreementDataService extends ExtendsFactory(
  State({ flags: AccountAgreementDataFlags }),
  ServiceManager<TFullManagers, TAccountDocumentsAgreementAction, AccountAgreementDataService>(),
) {
  public agreement$: BehaviorSubject<IDocumentsAgreement> = new BehaviorSubject(null);
  public maf$: BehaviorSubject<IDocumentsMaf> = new BehaviorSubject(null);

  constructor(private documentsController: DocumentsController) {
    super();
  }

  public getMaf(): void {
    this.documentsController
      .getMaf()
      .pipe(this.untilDestroyed())
      .subscribe((maf: IDocumentsMaf) => {
        this.emitToStream('maf$', maf);
      });
  }

  public getAgreementDocument(): void {
    const next = (agreement: IDocumentsAgreement) => {
      this.emitToStream('agreement$', agreement);
    };

    this.documentsController.getAgreement().pipe(this.untilDestroyed()).subscribe(next);
  }

  public sendAgreementDocument(doc: FormData): void {
    this.setState('flags', 'isUploadedAgreement', true);

    const next = ([document]: IDocument[]) => {
      const agreement: IDocumentsAgreement = this.getStreamValue('agreement$');

      agreement.document = document;

      this.setState('flags', 'isUploadedAgreement', false);
      this.emitToStream('agreement$', agreement);
      this.action(new ServiceAction('send-document', document));
    };

    this.documentsController
      .sendDocuments(doc)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-send-document'));
  }

  public destroy(): void {
    this.resetStreams(['agreement$', 'maf$']);
    this.resetStates(['flags']);
    this.unsubscribe();
  }
}
