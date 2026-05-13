import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  QueryList,
  TemplateRef,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { DocumentStatus } from '@core/modules/documents/classes/DocumentStatus';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';
import { covertArrayToFormData } from '@core/ui/file/handlers/file.handlers';
import { TFilePayload } from '@core/ui/file/types/file.types';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ITableComponent } from '@core/ui/table/interfaces/ITableComponent';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import {
  assign,
  findAndMergeItems,
  findIndexByProp,
  isNotNullish,
  removeItem,
} from '@noda-lib/utils/handlers';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ILegalDocsAdd } from '@page/account/interfaces/ILegalDocsAdd';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountViewService } from '@page/account/services/account.view.service';
import { AccountDataFlags } from '@page/account/states/account.data.flags';
import { AccountDataState } from '@page/account/states/account.data.state';
import { AccountViewFlags } from '@page/account/states/account.view.flags';
import { AccountViewState } from '@page/account/states/account.view.state';
import {
  IComment,
  ICommentAddResponse,
  TAccountAction,
  TAccountActionError,
  TAccountFileJSON,
  TFromPage,
} from '@page/account/types/account.types';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable, Subject } from 'rxjs';
import { tap } from 'rxjs/operators';

import { AccountLegalDocsImports } from './imports/account-legal-docs.imports';

@UntilDestroy()
@Component({
  selector: 'ng-account-legal-docs',
  templateUrl: './account-legal-docs.component.html',
  styleUrls: ['./account-legal-docs.component.scss'],
  imports: AccountLegalDocsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountLegalDocsComponent
  implements OnInit, OnDestroy, OnInitActionsListener, OnInitErrorsListener
{
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  public viewService: AccountViewService = inject(AccountViewService);
  private dataService: AccountDataService = inject(AccountDataService);
  private confirmService: ConfirmService = inject(ConfirmService);

  private rootStore: Store<RootStore> = useRootStore();

  private readonly alerts: AlertService = inject(AlertService);

  public documents$: TableRowsRequest$<IDocument> = this.getDocumentsSub();

  private uploadManipulator$: Subject<(c: UploadFileComponent) => void> = new Subject();

  public currentDocument$: Observable<IDocument> = this.dataService.getStream('currentDocument$');

  public columns: TableColumn[];

  public viewState: AccountViewState = this.viewService.getFullState('state');

  public viewFlags: AccountViewFlags = this.viewService.getFullState('flags');

  public dataState: AccountDataState = this.dataService.getFullState('state');

  public dataFlags: AccountDataFlags = this.dataService.getFullState('flags');

  @ViewChildren('fileUploadRef', {
    read: UploadFileComponent,
  })
  public $fileUploads: QueryList<UploadFileComponent>;

  @Input('documents$')
  private set _documents$(request: TableRowsRequest$<IDocument>) {
    this.documents$ = () =>
      request().pipe(tap(({ items }) => this.setIsDisabledAddDocument(items)));
  }

  @Input() public from: TFromPage = 'my-account';

  @Input()
  public merchant: IMerchant = this.rootStore.store.get('accountMerchant');

  @ViewChild('tableRef', { read: TableComponent })
  private tableRef$: ITableComponent;

  @ViewChild('defaultCellTpl')
  private defaultCellTpl: TemplateRef<null>;

  @ViewChild('fileCellTpl', { read: TemplateRef })
  private fileCellTpl: TemplateRef<null>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  private statusCellTpl: TemplateRef<null>;

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountAction) => {
        switch (action.type) {
          case 'send-documents': {
            this.afterSendDocuments(action.payload);
            break;
          }

          case 'add-document': {
            this.afterAddDocument(action.payload);
            break;
          }

          case 'delete-document': {
            this.afterDeleteDocument(action.payload);
            break;
          }

          case 'send-comment': {
            this.afterSendComment(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initColumns();
  }

  ngOnDestroy(): void {
    this.dataService.unsubscribeByTypes(['get-merchant']);
    this.viewService.setState('state', 'documents', []);
    this.viewService.setState('flags', 'isDisabledAddDocument', true);
  }

  private afterSendDocuments(documents: IDocument[]): void {
    const { id, fileName }: IDocument = documents[0];
    const alertText: string = Boolean(fileName) ? 'File has been sent' : 'File has been deleted';

    const update = (rows: IPaginationData<IDocument>): PaginationData<IDocument> => {
      const items: IDocument[] = findAndMergeItems(documents, rows.items, 'id');

      return new PaginationData(items, rows.totalItems);
    };

    this.deleteProcessingFilesId(id);
    this.dataService.emitToStream('currentDocument$', null);
    this.tableRef$.updateRows(update);
    this.viewService.setState('state', 'documents', []);
    this.alerts.open(alertText);
    this.updateRejectedUploadUrls();
  }

  private afterAddDocument(document: IDocument): void {
    const update = (rows: IPaginationData<IDocument>): PaginationData<IDocument> => {
      const updItems: IDocument[] = rows.items.concat(document);

      return new PaginationData(updItems, rows.totalItems);
    };

    this.showDocumentAddModal(false);

    this.tableRef$.updateRows(update);
    this.alerts.open('Document has been added');
  }

  private afterDeleteDocument(documentId: string): void {
    const update = (rows: IPaginationData<IDocument>): PaginationData<IDocument> => {
      const updItems: IDocument[] = rows.items.filter((item: IDocument) => item.id !== documentId);

      return new PaginationData(updItems, rows.totalItems);
    };

    this.deleteRemoveDocsId(documentId);
    this.dataService.emitToStream('currentDocument$', null);
    this.tableRef$.updateRows(update);
    this.confirmService.hidePopup();
    this.alerts.open('Document has been deleted');
  }

  private afterSendComment(info: ICommentAddResponse): void {
    const update = (rows: IPaginationData<IDocument>): PaginationData<IDocument> => {
      const changedItemIndex: number = findIndexByProp(rows.items, 'id', info.documentId);

      const copiedItems: IDocument[] = [...rows.items];
      const changedItem: IDocument = copiedItems[changedItemIndex];

      changedItem.commentAllowed = info.commentAllowed;
      changedItem.commentsCount++;

      return new PaginationData(copiedItems, rows.totalItems);
    };

    this.showDocumentCommentModal(false);

    this.tableRef$.updateRows(update);
    this.alerts.open('Comment has been added');
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe((error: TAccountActionError) => {
        switch (error.type) {
          case 'error-delete-document':
            this.afterDeleteDocumentError(error.error);
            break;

          case 'error-send-comment':
            this.afterSendCommentError(error.error);
            break;

          case 'error-add-document':
            this.afterAddDocumentError(error.error);
            break;

          case 'error-send-documents':
            this.afterSendDocumentsError(error.error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  private afterDeleteDocumentError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.deleteRemoveDocsIds();
    this.dataService.setState('flags', 'isLoadingDeletion', false);
    this.alerts.open(alertText, 'error');
  }

  private afterSendCommentError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.showDocumentCommentModal(false);
    this.dataService.emitToStream('currentDocument$', null);
    this.dataService.setState('flags', 'isSendingComment', false);
    this.alerts.open(alertText, 'error');
  }

  private afterAddDocumentError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.dataService.setState('flags', 'isSavedDocuments', false);
    this.showDocumentAddModal(false);
    this.alerts.open(alertText, 'error');
  }

  private afterSendDocumentsError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.showDocumentAddModal(false);
    this.updateFilesAfterServerError();
    this.alerts.open(alertText, 'error');
  }

  private initColumns(): void {
    const columns: TableColumn[] = this.viewService.getDataFromDB(['documents', 'table-options']);

    this.columns = this.transformColumns(columns);

    this.cdr.detectChanges();
  }

  public get isDisabledCommentsOpening(): boolean {
    const { processingFilesIds, removeDocsIds } = this.dataState;

    return Boolean(processingFilesIds.length || removeDocsIds.length);
  }

  public isCanDelete(row: IDocument): boolean {
    return !DocumentStatus.isAccepted(row.status) && row.deleteAllowed;
  }

  public isLoadingDelete(row: IDocument): boolean {
    return this.dataState.removeDocsIds.includes(row.id);
  }

  public isLoadingUploadFile(row: IDocument): boolean {
    return this.dataState.processingFilesIds.includes(row.id);
  }

  public transformColumns(columns: TableColumn[]): TableColumn[] {
    return columns.map(col => assign(col));
  }

  private getDocumentsSub(): TableRowsRequest$<IDocument> {
    return (params: IPage) =>
      this.dataService
        .getDocuments(params)
        .pipe(tap(({ items }) => this.setIsDisabledAddDocument(items)));
  }

  private setIsDisabledAddDocument(documents: IDocument[]): void {
    const merchantDocs: IDocument[] = documents.filter((doc: IDocument) => doc.deleteAllowed);

    this.viewService.setState('flags', 'isDisabledAddDocument', merchantDocs.length >= 30);
  }

  public getCellTemplate(type: string): TemplateRef<any> {
    switch (type) {
      case 'file': {
        return this.fileCellTpl;
      }
      case 'status': {
        return this.statusCellTpl;
      }
      default: {
        return this.defaultCellTpl;
      }
    }
  }

  public sendDocuments(upload: FileUpload): void {
    this.dataService.emitToStream('currentDocument$', upload.payload.data);
    this.viewService.changeDocumentFile(upload);
    this.addProcessingFilesId(upload.payload.data.id);

    const documents: FileUpload<TAccountFileJSON, TFilePayload<IDocument>>[] =
      this.viewService.getRequestDocuments();

    const formDataDocuments: FormData = covertArrayToFormData(documents, 'documents');

    this.dataService.sendDocuments(this.from, formDataDocuments, this.merchant.id);

    this.viewService.setState('state', 'documents', []);
  }

  public addDocument(document: ILegalDocsAdd): void {
    const formData: FormData = new FormData();

    Object.entries(document).forEach(([key, value]) => {
      if (isNotNullish(value)) formData.append(key, value);
    });

    this.dataService.addDocument(this.from, formData, this.merchant.id);
  }

  public sendComment(text: string): void {
    const comment: IComment = { text };
    const currentDocument: IDocument = this.dataService.getStreamValue('currentDocument$');

    this.dataService.sendComment(this.merchant.id, currentDocument.id, comment, this.from);
  }

  public async delete(document: IDocument): Promise<void> {
    const confirmation: boolean = await this.confirmService.confirm({
      title: 'Delete this document?',
      subtitle: '',
      loading: { primary: true },
      buttons: {
        primary: ['Delete', 'delete'],
        secondary: ['Cancel'],
      },
    });

    if (confirmation) {
      this.deleteDocument(document);
    }
  }

  public deleteDocument(document: IDocument): void {
    this.addRemoveDocsId(document.id);
    this.dataService.emitToStream('currentDocument$', document);
    this.dataService.deleteDocument(document.id, this.from, this.merchant.id);
  }

  public showDocumentAddModal(flag: boolean): void {
    if (!this.dataFlags.isSavedDocuments) {
      this.viewService.setState('flags', 'isShowDocumentAddModal', flag);
    }
  }

  public showDocumentCommentModal(flag: boolean, document?: IDocument): void {
    if (flag) {
      this.dataService.emitToStream('currentDocument$', document);
    } else {
      this.dataService.emitToStream('currentDocument$', null);
    }

    this.viewService.setState('flags', 'isShowDocumentCommentModal', flag);
  }

  private addRemoveDocsId(documentId: string): void {
    const removeDocsIds: string[] = this.dataService.getState('state', 'removeDocsIds');

    removeDocsIds.push(documentId);
  }

  private deleteRemoveDocsId(documentId: string): void {
    const removeDocsIds: string[] = this.dataService.getState('state', 'removeDocsIds');
    const updRemoveDocsIds: string[] = removeItem(removeDocsIds, documentId);

    this.dataService.setState('state', 'removeDocsIds', updRemoveDocsIds);
  }

  private deleteRemoveDocsIds(): void {
    this.dataService.setState('state', 'removeDocsIds', []);
  }

  private addProcessingFilesId(documentId: string): void {
    const processingFilesIds: string[] = this.dataService.getState('state', 'processingFilesIds');

    processingFilesIds.push(documentId);
  }

  private deleteProcessingFilesId(documentId: string): void {
    const processingFilesIds: string[] = this.dataService.getState('state', 'processingFilesIds');

    if (processingFilesIds.includes(documentId)) {
      const updProcessingFilesIds: string[] = removeItem(processingFilesIds, documentId);

      this.dataService.setState('state', 'processingFilesIds', updProcessingFilesIds);
    }
  }

  private updateRejectedUploadUrls(): void {
    this.uploadManipulator$.next((component: UploadFileComponent) => {
      const url: string = (component.payloadData as IDocument).url;

      component.url = url;
    });
  }

  private updateFilesAfterServerError(): void {
    const processingFilesIds: string[] = this.dataService.getState('state', 'processingFilesIds');

    for (const component of this.$fileUploads) {
      const payloadData = component.payloadData as IDocument;
      const isInProcess: boolean = processingFilesIds.includes(payloadData.id);

      if (isInProcess) {
        this.deleteProcessingFilesId(payloadData.id);

        component.file ? component.removeFile(true) : (component.url = component.cachedUrl);

        queueMicrotask(() => component.detect());

        break;
      }
    }
  }
}
