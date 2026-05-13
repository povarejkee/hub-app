import { Injectable } from '@angular/core';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { Store, useRootStore } from '@noda-lib/utils/store';
import {
  IComment,
  ICommentAddResponse,
  ICommentGetResponse,
} from '@page/account/types/account.types';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { DocumentsApiService } from './documents.api.service';
import { IDocument } from './interfaces/IDocument';
import { IDocumentsAgreement } from './interfaces/IDocumentsAgreement';
import { IDocumentsMaf } from './interfaces/IDocumentsMaf';
import { IDocumentsNda } from './interfaces/IDocumentsNda';
import { DocumentsSignInfo } from './models/DocumentsSignInfo.model';

@Injectable()
export class DocumentsController {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(private documentsService: DocumentsApiService) {}

  public getDocuments(query: IPage): Observable<IPaginationData<IDocument>> {
    return this.documentsService.getDocuments(query);
  }

  public sendDocuments(documents: FormData): Observable<IDocument[]> {
    return this.documentsService.sendDocuments(documents);
  }

  public addDocument(document: FormData): Observable<IDocument> {
    return this.documentsService.addDocument(document);
  }

  public deleteDocument(documentId: string): Observable<void> {
    return this.documentsService.deleteDocument(documentId);
  }

  public getComments(documentId: string): Observable<ICommentGetResponse> {
    return this.documentsService.getComments(documentId).pipe(
      tap((response: ICommentGetResponse) => {
        this.rootStore.store.patch({ comments: response.items });
      }),
    );
  }

  public sendComment(documentId: string, comment: IComment): Observable<ICommentAddResponse> {
    return this.documentsService.sendComment(documentId, comment);
  }

  public getMaf(): Observable<IDocumentsMaf> {
    return this.documentsService.getMaf().pipe(
      tap((maf: IDocumentsMaf) => {
        this.rootStore.store.patch({ maf });
      }),
    );
  }

  public signMaf(info: DocumentsSignInfo): Observable<void> {
    return this.documentsService.signMaf(info);
  }

  public getAgreement(): Observable<IDocumentsAgreement> {
    return this.documentsService.getAgreement();
  }

  public signAgreement(info: DocumentsSignInfo): Observable<void> {
    return this.documentsService.signAgreement(info);
  }

  public getNda(): Observable<IDocumentsNda> {
    return this.documentsService.getNda();
  }

  public signNda(info: DocumentsSignInfo): Observable<void> {
    return this.documentsService.signNda(info);
  }

  public switchNeedNDA(flag: boolean): Observable<IDocumentsNda> {
    return this.documentsService.switchNeedNDA(flag);
  }
}
