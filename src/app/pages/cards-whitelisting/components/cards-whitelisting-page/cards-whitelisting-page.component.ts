import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { CardsWhitelistingDataService } from '@page/cards-whitelisting/services/cards-whitelisting.data.service';
import { CardsWhitelistingViewService } from '@page/cards-whitelisting/services/cards-whitelisting.view.service';
import { CardsWhitelistingDataFlags } from '@page/cards-whitelisting/states/cards-whitelisting.data.flags';
import { CardsWhitelistingViewState } from '@page/cards-whitelisting/states/cards-whitelisting.view.state';
import { TWhitelistingRouteData } from '@page/cards-whitelisting/types/cards-whitelisting.types';
import { ICardWhitelisting } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelisting.interface';
import { ICardsWhitelistingImportResponse } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelistingImportResponse';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';

import { CardsWhitelistingViewFlags } from '../../states/cards-whitelisting.view.flags';
import { CardsWhitelistingPageImports } from './imports/cards-whitelisting-page.imports';
import { CardsWhitelistingPageProviders } from './providers/cards-whitelisting-page.providers';

@UntilDestroy()
@Component({
  selector: 'ng-cards-whitelisting-page',
  templateUrl: './cards-whitelisting-page.component.html',
  styleUrls: ['./cards-whitelisting-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardsWhitelistingPageImports,
  providers: CardsWhitelistingPageProviders,
})
export class CardsWhitelistingPageComponent
  implements OnInit, OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  public cardsWhitelisting$: TableRowsRequest$<ICardWhitelisting>;
  public whitelisting$: Observable<ICardWhitelisting | null> =
    this.dataService.getStream('whitelisting$');

  public columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);

  public viewFlags: CardsWhitelistingViewFlags = this.viewService.getFullState('flags');
  public viewState: CardsWhitelistingViewState = this.viewService.getFullState('state');
  public dataFlags: CardsWhitelistingDataFlags = this.dataService.getFullState('flags');

  private rootStore: Store<RootStore> = useRootStore();
  private merchantId$: Observable<string> = this.rootStore.store
    .toRx((this.route.snapshot.data as TWhitelistingRouteData).merchantStoreKey)
    .pipe(map(merchant => merchant?.id));
  private merchantId: string;

  @ViewChild('actionsCellTpl', { read: TemplateRef })
  private actionsCellTpl: TemplateRef<any>;

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private defaultCellTpl: TemplateRef<any>;

  @ViewChild('tableRef', { read: TableComponent })
  private tableRef: TableComponent;

  constructor(
    private dataService: CardsWhitelistingDataService,
    private viewService: CardsWhitelistingViewService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private confirmService: ConfirmService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'edit-item': {
            this.afterEditItem(action.payload);
            break;
          }
          case 'add-item': {
            this.afterAddItem(action.payload);
            break;
          }
          case 'remove-item': {
            this.afterRemoveItem(action.payload);
            break;
          }
          case 'import-file': {
            this.afterImportFile(action.payload);
            break;
          }
          case 'confirm-import': {
            this.afterConfirmImport();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ error, type }) => {
        switch (type) {
          case 'error-add-item':
          case 'error-edit-item': {
            this.afterEditError(error);
            break;
          }
          case 'error-remove-item': {
            this.afterRemoveError(error);
            break;
          }
          case 'error-import-file': {
            this.afterImportError(error);
            break;
          }
          case 'error-confirm-import': {
            this.afterConfirmError(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initTableRequest();
  }

  public getCellTemplate(type: string): TemplateRef<any> {
    switch (type) {
      case 'actions': {
        return this.actionsCellTpl;
      }
      default: {
        return this.defaultCellTpl;
      }
    }
  }

  public onAddItem(): void {
    this.viewService.setEditModalType('create');
    this.toggleShowEditItemModal(true);
  }

  private afterAddItem(item: ICardWhitelisting): void {
    this.toggleShowEditItemModal(false);
    this.dataService.emitToStream('whitelisting$', null);

    this.tableRef.updateRows((rows: IPaginationData<ICardWhitelisting>) => {
      const items: ICardWhitelisting[] = [...rows.items];
      items.unshift(item);
      const totalItems: number = rows.totalItems + 1;

      return new PaginationData(items, totalItems);
    });

    this.alerts.open('Whitelist item has been successfully added');
  }

  public onEditItem(item: ICardWhitelisting): void {
    this.viewService.setEditModalType('edit');
    this.dataService.emitToStream('whitelisting$', item);
    this.toggleShowEditItemModal(true);
  }

  public toggleShowEditItemModal(flag: boolean): void {
    this.viewService.toggleShowEditModal(flag);
  }

  public editCardWhitelisting(item: ICardWhitelisting): void {
    if (this.viewState.editModalType === 'edit') {
      this.dataService.editCardWhitelisting(this.merchantId, item);
    }
    if (this.viewState.editModalType === 'create') {
      this.dataService.addCardWhitelisting(this.merchantId, item);
    }
  }

  private afterEditItem(item: ICardWhitelisting): void {
    this.toggleShowEditItemModal(false);
    this.dataService.emitToStream('whitelisting$', null);

    this.tableRef.updateRows((rows: IPaginationData<ICardWhitelisting>) => {
      const items: ICardWhitelisting[] = rows.items.map(i => {
        if (i.id === item.id) {
          return item;
        }

        return i;
      });

      return new PaginationData(items, rows.totalItems);
    });

    this.alerts.open('Whitelist item has been successfully edited');
  }

  private afterEditError(error: HttpErrorResponse): void {
    const message: string = getAlertTextByServerError(error);
    this.dataService.setState('flags', 'isEditing', false);
    this.alerts.open(message, 'error');
  }

  public async onRemoveItem(item: ICardWhitelisting): Promise<void> {
    const isCanRemoved: boolean = await this.confirmService.confirm({
      title: 'Do you really want to delete this item?',
      subtitle: '',
      loading: { primary: true },
      buttons: {
        primary: ['Delete', 'delete'],
        secondary: ['Cancel'],
      },
    });

    if (isCanRemoved) {
      this.dataService.removeCardWhitelisting(this.merchantId, item);
    }
  }

  private afterRemoveItem(item: ICardWhitelisting): void {
    this.confirmService.hidePopup();

    this.tableRef.updateRows((rows: IPaginationData<ICardWhitelisting>) => {
      const items: ICardWhitelisting[] = rows.items.filter(i => i.id !== item.id);
      const totalItems: number = rows.totalItems - 1;

      return new PaginationData(items, totalItems);
    });

    this.alerts.open('Whitelist item has been successfully deleted');
  }

  private afterRemoveError(error: HttpErrorResponse): void {
    const message: string = getAlertTextByServerError(error);
    this.dataService.setState('flags', 'isRemoving', false);
    this.alerts.open(message, 'error');
  }

  public toggleShowImportModal(flag: boolean): void {
    this.viewService.toggleShowImportModal(flag);
  }

  public importWhitelisting(fileUpload: FileUpload): void {
    this.dataService.importWhitelisting(this.merchantId, fileUpload.convertToFormData());
  }

  public afterImportFile(response: ICardsWhitelistingImportResponse): void {
    this.viewService.setState('flags', 'isShowImportModal', false);
    if (!response.parsingErrors) {
      this.alerts.open(`${response.validRowsCount} whitelist items are going to be uploaded`);
    } else {
      this.viewService.setImportResponse(response);
      this.toggleShowConfirmImportModal(true);
    }
  }

  private afterImportError(error: HttpErrorResponse): void {
    const message: string = getAlertTextByServerError(error);
    this.dataService.setState('flags', 'isImporting', false);
    this.alerts.open(message, 'error');
  }

  public toggleShowConfirmImportModal(flag: boolean): void {
    this.viewService.toggleShowImportConfirmModal(flag);
  }

  public confirmImport(id: string): void {
    this.dataService.confirmImportWhitelisting(this.merchantId, id);
  }

  private afterConfirmImport(): void {
    this.toggleShowConfirmImportModal(false);
    this.alerts.open(
      `${this.viewState.importResponse.validRowsCount} whitelist items are going to be uploaded`,
    );
    this.viewService.setImportResponse(null);
  }

  private afterConfirmError(error: HttpErrorResponse): void {
    const message: string = getAlertTextByServerError(error);
    this.alerts.open(message, 'error');
    this.viewService.setImportResponse(null);
  }

  public onDownloadCSV(): void {}

  private initTableRequest(): void {
    this.merchantId$.pipe(filter(Boolean), take(1)).subscribe((id: string) => {
      this.cardsWhitelisting$ = this.dataService.getCardsWhitelisting(id);
      this.merchantId = id;
      this.cdr.detectChanges();
    });
  }
}
