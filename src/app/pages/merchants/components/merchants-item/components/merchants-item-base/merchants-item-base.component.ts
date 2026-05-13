import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DocumentStatus } from '@core/modules/documents/classes/DocumentStatus';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { covertArrayToFormData } from '@core/ui/file/handlers/file.handlers';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { Initialize } from '@noda-lib/utils/decorators';
import { assign } from '@noda-lib/utils/handlers';
import { TSignalState } from '@noda-lib/utils/managers';
import { MIDocumentsRow } from '@page/merchants/components/merchants-item/classes/MIDocumentsRow';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { MerchantsItemViewService } from '@page/merchants/components/merchants-item/services/merchants-item.view.service';
import { MerchantsItemDataFlags } from '@page/merchants/components/merchants-item/states/merchants-item.data.flags';
import { MerchantsItemDataState } from '@page/merchants/components/merchants-item/states/merchants-item.data.state';
import { MerchantsItemViewState } from '@page/merchants/components/merchants-item/states/merchants-item.view.state';
import { TDocumentForm } from '@page/merchants/components/merchants-item/types/merchants-item.types';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { IDocumentsNda } from '@store/modules/documents/interfaces/IDocumentsNda';
import { Document } from '@store/modules/documents/models/Document.model';
import { isBlockedMerchant } from '@store/modules/merchants/handlers/merchants.handlers';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { MerchantsItemBaseImports } from './imports/merchants-item-base.imports';

@Component({
  selector: 'ng-merchants-item-base',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: MerchantsItemBaseImports,
})
export abstract class MerchantsItemBaseComponent<T extends IDocumentsAgreement | IDocumentsNda>
  implements OnInit
{
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  protected readonly viewService: MerchantsItemViewService = inject(MerchantsItemViewService);
  protected readonly dataService: MerchantsItemDataService = inject(MerchantsItemDataService);
  private readonly alerts: AlertService = inject(AlertService);

  public abstract formType: Exclude<TDocumentForm, 'maf'>;
  public abstract documents$: TableRowsRequest$<MIDocumentsRow>;

  public uploadDocument: FileUpload;
  public readonly merchant: IMerchant = this.dataService.getStreamValue('merchant$');

  protected readonly viewState: TSignalState<MerchantsItemViewState> =
    this.viewService.getFullSignalState('state');
  protected readonly dataState: TSignalState<MerchantsItemDataState> =
    this.dataService.getFullSignalState('state');
  protected readonly dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');

  protected readonly columns: TableColumn[] = this.viewService.getTableColumns();

  protected readonly declineLoading: Signal<boolean> = computed(
    () => this.dataState.declinedDocument() === this.formType,
  );
  protected readonly acceptLoading: Signal<boolean> = computed(
    () => this.dataState.uploadedDocument() === this.formType,
  );
  protected readonly editLoading: Signal<boolean> = computed(
    () => this.dataState.editedDocument() === this.formType,
  );

  private readonly tableRef$: Signal<TableComponent> = viewChild('tableRef');
  private readonly defaultCellTpl$: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private readonly statusCellTpl$: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private readonly fileCellTpl$: Signal<TemplateRef<any>> = viewChild('fileCellTpl');
  private readonly actionsCellTpl$: Signal<TemplateRef<any>> = viewChild('actionsCellTpl');

  @Initialize()
  initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(action => {
        switch (action.type) {
          case 'send-document': {
            const document: IDocument = this.getFormDocument(action.payload as T);
            this.afterSend(document);
            break;
          }
          case 'decline-document': {
            this.afterDecline(action.payload);
            break;
          }
          case 'edit-document': {
            this.afterEditDocument(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initRowsRequest();
    this.getDocuments();
  }

  protected abstract getFormDocument(value: T): IDocument;

  protected abstract getRowsRequest(): Observable<IPaginationData<MIDocumentsRow>>;

  protected abstract getDocuments(): void;

  public initRowsRequest(): void {
    this.documents$ = () =>
      this.getRowsRequest().pipe(
        tap(({ items }) => {
          if (items.length) {
            const { document } = items.find(item => item.type === 'merchant');

            this.changeColumns(document);
          }
        }),
      );
  }

  public getCellTemplate(columnDef: string): TemplateRef<any> {
    switch (columnDef) {
      case 'status': {
        return this.statusCellTpl$();
      }
      case 'url': {
        return this.fileCellTpl$();
      }
      case 'actions': {
        return this.actionsCellTpl$();
      }
      default: {
        return this.defaultCellTpl$();
      }
    }
  }

  public get disabled(): boolean {
    return isBlockedMerchant(this.merchant);
  }

  public get emptyMessage(): string {
    return 'No documents are requested';
  }

  public isDisabledAccept(): boolean {
    return !this.uploadDocument || this.declineLoading();
  }

  public isEnabledUploadFile(row: MIDocumentsRow): boolean {
    return row.type === 'admin' && DocumentStatus.isRequested(row.document.status);
  }

  public isEnabledRemoveFile(row: MIDocumentsRow): boolean {
    return this.isEnabledUploadFile(row) && Boolean(this.uploadDocument);
  }

  public isShowNoteMessage(row: MIDocumentsRow) {
    switch (row.type) {
      case 'admin': {
        return !this.uploadDocument && DocumentStatus.isRequested(row.document.status);
      }
      case 'merchant': {
        return Boolean(row.document.rejectReason);
      }
    }
  }

  public getNoteMessage(row: MIDocumentsRow): string {
    switch (row.type) {
      case 'admin': {
        return 'Please add form';
      }
      case 'merchant': {
        return row.document.rejectReason;
      }
    }
  }

  public isShowDeclineBtn(document: IDocument): boolean {
    return DocumentStatus.isReview(document.status);
  }

  public isShowEditBtn(document: IDocument): boolean {
    return DocumentStatus.isRejected(document.status);
  }

  public isShowAcceptBtn(document: IDocument): boolean {
    return DocumentStatus.isRequested(document.status);
  }

  protected transformToRows(merchantDocument: IDocument): IPaginationData<MIDocumentsRow> {
    if (!merchantDocument.url) {
      return new PaginationData([], 2);
    }

    const isRequested: boolean = DocumentStatus.isReview(merchantDocument.status);
    const status: number = isRequested ? EnDocumentsStatus.Requested : merchantDocument.status;
    const url: string = isRequested ? null : merchantDocument.url;
    const adminDocument: Document = new Document().merge({
      ...merchantDocument,
      status,
      url,
    });
    const rows = [
      new MIDocumentsRow('merchant', merchantDocument),
      new MIDocumentsRow('admin', adminDocument),
    ];

    return new PaginationData(rows, 2);
  }

  public changeFile(upload: FileUpload): void {
    if (!upload.file) {
      this.uploadDocument = null;
    } else {
      upload.setJSON({ id: upload.payload.data.id });
      this.uploadDocument = upload;
    }
  }

  public send(): void {
    const formData: FormData = covertArrayToFormData([this.uploadDocument], 'documents');
    this.dataService.sendDocument(formData, this.formType);
  }

  private afterSend(document: IDocument): void {
    const rows: IPaginationData<MIDocumentsRow> = this.transformToRows(document);

    this.tableRef$().changeRows(rows);
    this.changeColumns(document);
    this.uploadDocument = null;
    this.alerts.open('Document has been sent and accepted');
  }

  public toggleDeclineModal(value: TDocumentForm): void {
    this.viewService.toggleDeclineModal(value);
  }

  private afterDecline(document: IDocument): void {
    this.toggleDeclineModal(null);
    this.changeRows(document);

    this.alerts.open(`Document "${document.name}" was rejected`);
  }

  public toggleEditModal(value: TDocumentForm): void {
    this.viewService.toggleEditModal(value);
  }

  public afterEditDocument(document: IDocument): void {
    this.changeRows(document);
    this.toggleEditModal(null);
    this.alerts.open(`Document "${document.name}" has been edited`);
  }

  private changeColumns(document: IDocument): void {
    const isRemoveActionsColumn: boolean = DocumentStatus.isAccepted(document.status);

    switch (true) {
      case isRemoveActionsColumn: {
        this.tableRef$().removeColumns(['actions']);
        break;
      }
    }
  }

  private changeRows(document: IDocument): void {
    this.tableRef$().updateRows((rows: IPaginationData<MIDocumentsRow>) => {
      const items: MIDocumentsRow[] = rows.items.map((row: MIDocumentsRow) =>
        assign(row, { document }),
      );

      return new PaginationData(items, rows.totalItems);
    });
  }
}
