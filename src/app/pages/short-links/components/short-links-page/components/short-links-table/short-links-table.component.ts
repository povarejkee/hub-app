import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  Signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RolesUtils } from '@core/classes/RolesUtils';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ITableComponent } from '@core/ui/table/interfaces/ITableComponent';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { TBadgeAppearance } from '@noda-lib/assets/components';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { provideApiHub, useApiHub } from '@noda-lib/utils/http';
import { WINDOW } from '@noda-lib/utils/injection';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ShortLinksApiHub } from '@page/short-links/api';
import { ShortLinksDB } from '@page/short-links/db/short-links.db';
import { IGenerateTestLink } from '@page/short-links/interfaces';
import { ShortLinksDataService } from '@page/short-links/services/short-links.data.service';
import { TNotifications } from '@page/short-links/types/short-links.types';
import { IShortLinksItem } from '@store/modules/short-links/interfaces/IShortLinks';
import { RootStore } from '@store/store/classes/Store.model';

import { ShortLinksTableImports } from './imports';

@Component({
  selector: 'ng-short-links-table',
  templateUrl: './short-links-table.component.html',
  styleUrls: ['./short-links-table.component.scss'],
  imports: ShortLinksTableImports,
  providers: [provideApiHub(ShortLinksApiHub)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShortLinksTableComponent {
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private dataService: ShortLinksDataService = inject(ShortLinksDataService);
  private window: Window = inject(WINDOW);
  private readonly alert: AlertService = inject(AlertService);

  protected openPanel: InputSignal<(value: string) => void> = input.required();

  private apiHub: ShortLinksApiHub = useApiHub(ShortLinksApiHub, {
    onDestroy: { abort: true },
  });
  private rootStore: Store<RootStore> = useRootStore();
  private isResellerMerchant: boolean = RolesUtils.isReseller(
    this.rootStore.store.get('accountMerchant'),
  );

  public links$: TableRowsRequest$<IShortLinksItem> = this.dataService.getShortLinks();

  public columns: TableColumn[] = this.getColumns(this.isResellerMerchant);
  public notifications: TNotifications = getDataFromDB(ShortLinksDB, ['notifications']);

  private tableRef: Signal<ITableComponent> = viewChild(TableComponent);
  private defaultCellTpl: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private nameCellTpl: Signal<TemplateRef<any>> = viewChild('nameCellTpl');
  private linkCellTpl: Signal<TemplateRef<any>> = viewChild('linkCellTpl');
  private statusCellTpl: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private merchantCellTpl: Signal<TemplateRef<any>> = viewChild('merchantCellTpl');

  protected rowClick: OutputEmitterRef<IShortLinksItem> = output();

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(action => {
        switch (action.type) {
          case 'create-link': {
            this.afterCreateLink(action.payload);
            break;
          }
          case 'deactivate-link': {
            this.afterDeactivate(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  public getCellTemplate(columnDef: string): TemplateRef<any> {
    switch (columnDef) {
      case 'name': {
        return this.nameCellTpl();
      }
      case 'link': {
        return this.linkCellTpl();
      }
      case 'status': {
        return this.statusCellTpl();
      }
      case 'merchant': {
        return this.merchantCellTpl();
      }

      default: {
        return this.defaultCellTpl();
      }
    }
  }

  public getBadgeAppearance(paymentStatus: string): TBadgeAppearance {
    return paymentStatus.toLocaleLowerCase() === 'paid' ? 'success' : 'warning';
  }

  public onRowClick(item: IShortLinksItem): void {
    this.rowClick.emit(item);
  }

  private afterCreateLink(link: IShortLinksItem): void {
    this.tableRef().addRow(link, 'begin');
  }

  protected generateTestCardLink(): void {
    if (this.apiHub.generateTestCardLink$.loading()) return;

    this.alert.open(this.notifications.generateTestCardLink, 'info', {
      label: null,
    });

    this.apiHub.generateTestCardLink$.send(null, {
      connect: {
        next: (response: IGenerateTestLink) =>
          response && this.window.open(response?.link, '_blank'),
        error: () => this.alert.open(this.notifications.error, 'error'),
      },
    });
  }

  private afterDeactivate(link: IShortLinksItem): void {
    this.tableRef().editRow(link, 'id');
  }

  private getColumns(isReseller: boolean): TableColumn[] {
    const tableMode: 'default' | 'reseller' = isReseller ? 'reseller' : 'default';

    return getDataFromDB(ShortLinksDB, ['table', tableMode, 'columns']);
  }
}
