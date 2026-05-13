import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ITableComponent } from '@core/ui/table/interfaces/ITableComponent';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { PaginationDataManager } from '@core/utils/pagination/classes/PaginationData.manager';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { assign, isNotNullish } from '@noda-lib/utils/handlers';
import { OnInitActionsListener, TSignalState } from '@noda-lib/utils/managers';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';
import { MerchantSetDocumentStatus } from '@store/modules/merchants/models/MerchantSetDocument.model';
import { Observable } from 'rxjs';

import { MerchantsItemDataService } from '../../services/merchants-item.data.service';
import { MerchantsItemViewService } from '../../services/merchants-item.view.service';
import { MerchantsItemDataFlags } from '../../states/merchants-item.data.flags';
import { MerchantsItemDataState } from '../../states/merchants-item.data.state';
import { MerchantsItemViewState } from '../../states/merchants-item.view.state';
import {
  TLoadingStatusType,
  TMerchantItemActions,
  TMerchantsDocumentsModal,
} from '../../types/merchants-item.types';
import { MerchantsItemLegalDocsImports } from './imports/merchants-item-legal-docs.imports';

@UntilDestroy()
@Component({
  selector: 'ng-merchants-item-legal-docs',
  templateUrl: './merchants-item-legal-docs.component.html',
  styleUrls: ['./merchants-item-legal-docs.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: MerchantsItemLegalDocsImports,
})
export class MerchantsItemLegalDocsComponent implements AfterViewInit, OnInitActionsListener {
  private readonly alerts: AlertService = inject(AlertService);

  public documents$: TableRowsRequest$<IDocument> = this.dataService.getMerchantsDocuments();

  public document$: Observable<IDocument> = this.dataService.getStream('document$');

  public merchant: IMerchant = this.dataService.getStreamValue('merchant$');

  public columns: TableColumn[];

  public readonly dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');
  public readonly dataState: TSignalState<MerchantsItemDataState> =
    this.dataService.getFullSignalState('state');

  public readonly viewState: TSignalState<MerchantsItemViewState> =
    this.viewService.getFullSignalState('state');

  private readonly tableRef$: Signal<ITableComponent> = viewChild('tableRef', {
    read: TableComponent,
  });
  private readonly defaultCellTpl: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private readonly statusCellTpl: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private readonly fileCellTpl: Signal<TemplateRef<any>> = viewChild('fileCellTpl');
  private readonly actionsCellTpl: Signal<TemplateRef<any>> = viewChild('actionsCellTpl');
  private readonly commentCellTpl: Signal<TemplateRef<any>> = viewChild('commentCellTpl');

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: MerchantsItemDataService,
    private viewService: MerchantsItemViewService,
    private confirmService: ConfirmService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMerchantItemActions): void => {
        switch (action.type) {
          case 'add-document': {
            this.afterAddDocument(action.payload);
            break;
          }
          case 'edit-document': {
            this.afterEditDocument(action.payload);
            break;
          }
          case 'remove-document': {
            this.afterRemoveDocument(action.payload);
            break;
          }
          case 'set-document-status': {
            this.afterSetDocumentStatus(action.payload);
            break;
          }
          case 'notify-document': {
            this.alerts.open('Notification sent');
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngAfterViewInit(): void {
    this.initColumns();
  }

  private initColumns(): void {
    const columns: TableColumn[] = this.viewService.getDataFromDB([
      'item',
      'legalDocs',
      'table-options',
    ]);

    this.columns = this.transformColumns(columns);
    this.cdr.detectChanges();
  }

  public transformColumns(columns: TableColumn[]): TableColumn[] {
    return columns.map(col => assign(col));
  }

  public getCellTemplate(type: string): TemplateRef<any> {
    switch (type) {
      case 'actions': {
        return this.actionsCellTpl();
      }
      case 'url': {
        return this.fileCellTpl();
      }
      case 'comment': {
        return this.commentCellTpl();
      }
      case 'status': {
        return this.statusCellTpl();
      }
      default: {
        return this.defaultCellTpl();
      }
    }
  }

  public closeModal(): void {
    this.viewService.setSignalState('state', 'showModalType', null);
  }

  public openModal(type: TMerchantsDocumentsModal): void {
    this.viewService.setSignalState('state', 'showModalType', type);
  }

  public addDocument(document: IMerchantsSaveDocument): void {
    const formData: FormData = new FormData();

    Object.entries(document).forEach(([key, value]) => {
      if (isNotNullish(value)) formData.append(key, value);
    });

    this.dataService.addMerchantDocument(formData);
  }

  public afterAddDocument(document: IDocument): void {
    this.tableRef$().addRow(document);
    this.closeModal();
    this.alerts.open(`Document "${document.name}" added`);
  }

  public showCommentModal(document: IMerchantsSaveDocument): void {
    this.dataService.emitToStream('document$', document as IDocument);
    this.openModal('comments');
  }

  public showEditModal(document: IMerchantsSaveDocument): void {
    this.dataService.emitToStream('document$', document as IDocument);
    this.openModal('edit');
  }

  public editDocument(document: IMerchantsSaveDocument): void {
    this.dataService.editDocument(document);
  }

  public afterEditDocument(document: IDocument): void {
    const update = (rows: IPaginationData<IDocument>): IPaginationData<IDocument> => {
      return new PaginationDataManager(rows).editItem(document, 'id');
    };

    this.tableRef$().updateRows(update);
    this.closeModal();
    this.alerts.open(`Document "${document.name}" has been edited`);
  }

  public async confirmRemoveDocument(document: IDocument): Promise<void> {
    const isRemoveDocument: boolean = await this.confirmService.confirm({
      title: 'Delete this document?',
      subtitle: '',
      loading: { primary: true },
      buttons: {
        primary: ['Delete', 'delete'],
        secondary: ['Cancel'],
      },
    });

    if (isRemoveDocument) {
      this.removeDocument(document);
    }
  }

  public removeDocument(document: IDocument): void {
    this.dataService.removeDocument(document);
  }

  public afterRemoveDocument(document: IDocument): void {
    const update = (rows: IPaginationData<IDocument>): IPaginationData<IDocument> => {
      return new PaginationDataManager(rows).removeItem(document, 'id');
    };

    this.tableRef$().updateRows(update);
    this.confirmService.hidePopup();
    this.alerts.open(`Document "${document.name}" deleted`);
  }

  private getStateStatusesArrayByType(type: TLoadingStatusType): string[] {
    const { acceptDocumentIds, declineDocumentIds, setDocumentStatusIds } = this.dataState;

    switch (type) {
      case 'accept': {
        return acceptDocumentIds();
      }
      case 'decline': {
        return declineDocumentIds();
      }
      case 'any': {
        return setDocumentStatusIds();
      }
    }
  }

  private setStatusesArrayByType(
    type: TLoadingStatusType,
    action: 'add' | 'remove',
    documentId: string,
  ): void {
    const statusesArray: string[] = this.getStateStatusesArrayByType(type);
    const idIndex: number = statusesArray.indexOf(documentId);

    switch (action) {
      case 'add': {
        const isNotContainId: boolean = !~idIndex;
        if (isNotContainId) {
          statusesArray.push(documentId);
        }
        break;
      }
      case 'remove': {
        const isContainId: boolean = Boolean(~idIndex);
        if (isContainId) {
          statusesArray.splice(idIndex, 1);
        }
        break;
      }
    }
  }

  public isLoading(type: TLoadingStatusType, documentId: string): boolean {
    const loadingArray: string[] = this.getStateStatusesArrayByType(type);

    return loadingArray.includes(documentId);
  }

  public showDeclineModal(document: IDocument): void {
    this.dataService.emitToStream('document$', document);
    this.openModal('decline');
  }

  public declineDocument(candidate: IMerchantSetDocumentStatus): void {
    const document: IDocument = this.dataService.getStreamValue('document$');

    this.setStatusesArrayByType('decline', 'add', document.id);

    this.dataService.setDocumentStatus(candidate, document);
  }

  public afterDeclineDocument(document: IDocument): void {
    this.setStatusesArrayByType('decline', 'remove', document.id);
    this.closeModal();
    this.alerts.open(`Document "${document.name}" was rejected`);
  }

  public async confirmAcceptDocument(document: IDocument): Promise<void> {
    const isAcceptDocument: boolean = await this.confirmService.confirm({
      title: 'Accept changes?',
      subtitle: '',
      isNegativeAction: false,
      buttons: {
        primary: ['Accept'],
        secondary: ['Cancel'],
      },
      loading: { primary: true },
    });

    if (isAcceptDocument) {
      this.acceptDocument(document);
    }
  }

  public acceptDocument(document: IDocument): void {
    const candidate: IMerchantSetDocumentStatus = new MerchantSetDocumentStatus(
      null,
      EnDocumentsStatus.Done,
    );
    this.setStatusesArrayByType('accept', 'add', document.id);
    this.dataService.setDocumentStatus(candidate, document);
  }

  public afterAcceptDocument(document: IDocument): void {
    this.setStatusesArrayByType('accept', 'remove', document.id);
    this.confirmService.hidePopup();
    this.alerts.open(`Document "${document.name}" is accepted`);
  }

  public setDocumentStatus(value: number, document: IDocument): void {
    switch (value) {
      case EnDocumentsStatus.Done: {
        this.confirmAcceptDocument(document);
        break;
      }
      case EnDocumentsStatus.Rejected: {
        this.showDeclineModal(document);
        break;
      }
      default: {
        this.setAnyDocumentStatus(value, document);
      }
    }
  }

  public setAnyDocumentStatus(value: number, document: IDocument): void {
    const candidate: IMerchantSetDocumentStatus = new MerchantSetDocumentStatus(null, value);

    this.setStatusesArrayByType('any', 'add', document.id);
    this.dataService.setDocumentStatus(candidate, document);
  }

  public afterSetAnyDocumentStatus(document: IDocument): void {
    this.setStatusesArrayByType('any', 'remove', document.id);
    this.alerts.open('Document status has been changed');
  }

  private afterSetDocumentStatus(document: IDocument): void {
    const update = (rows: IPaginationData<IDocument>): IPaginationData<IDocument> => {
      return new PaginationDataManager(rows).editItem(document, 'id');
    };

    this.tableRef$().updateRows(update);

    switch (document.status) {
      case EnDocumentsStatus.Done: {
        this.afterAcceptDocument(document);
        break;
      }
      case EnDocumentsStatus.Rejected: {
        this.afterDeclineDocument(document);
        break;
      }
      default: {
        this.afterSetAnyDocumentStatus(document);
      }
    }
  }
}
