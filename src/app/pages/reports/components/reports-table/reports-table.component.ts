import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { OnInitSignalRActionsListener } from '@core/api/signalr/interfaces/OnInitSignalRActionsListener.hook';
import { SignalRService } from '@core/api/signalr/signalr.service';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { findIndexByProp } from '@noda-lib/utils/handlers';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { ReportsDataService } from '@page/reports/services/reports.data.service';
import { ReportsViewService } from '@page/reports/services/reports.view.service';
import { TReportSignalRAction, TReportTypeIcon } from '@page/reports/types/reports.types';
import { EnReportType } from '@store/modules/reports/enums/reports.enums';
import { isProcessingReport } from '@store/modules/reports/handlers/reports.handlers';
import { IReport } from '@store/modules/reports/interfaces/IReport';

import { ReportsTableImports, ReportsTableProviders } from './imports';

@UntilDestroy()
@Component({
  selector: 'ng-reports-table',
  templateUrl: './reports-table.component.html',
  styleUrls: ['./reports-table.component.scss'],
  imports: ReportsTableImports,
  providers: ReportsTableProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsTableComponent implements OnInitActionsListener, OnInitSignalRActionsListener {
  private readonly alerts: AlertService = inject(AlertService);

  public reports$: TableRowsRequest$<IReport> = this.dataService.getReports();
  public columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);

  @ViewChild('tableRef', { read: TableComponent })
  public $tableRef: TableComponent;

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  public $defaultCellTpl: TemplateRef<null>;

  @ViewChild('typeCellTpl', { read: TemplateRef })
  public $typeCellTpl: TemplateRef<null>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  public $statusCellTpl: TemplateRef<null>;

  @ViewChild('actionsCellTpl', { read: TemplateRef })
  public $actionsCellTpl: TemplateRef<null>;

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: ReportsDataService,
    private viewService: ReportsViewService,
    private confirmService: ConfirmService,
    private signalRService: SignalRService<TReportSignalRAction>,
  ) {}

  // todo 1229: бэк должен ругаться на удаление репорта, если его удаляет заблоченный мерч
  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'report-remove': {
            this.afterRemoveReport(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  initSignalRActionsListener(): void {
    const actions: Array<TReportSignalRAction['type']> = this.viewService.getDataFromDB([
      'table',
      'signalr-actions',
    ]);

    this.signalRService
      .on(actions)
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'report_completed':
            this.afterReportCompleted(action.payload);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  public isBlockedRemoveReport(report: IReport): boolean {
    return isProcessingReport(report);
  }

  public getCellTemplate(type: string): TemplateRef<null> {
    switch (type) {
      case 'type': {
        return this.$typeCellTpl;
      }

      case 'status': {
        return this.$statusCellTpl;
      }

      case 'actions': {
        return this.$actionsCellTpl;
      }

      default: {
        return this.$defaultCellTpl;
      }
    }
  }

  public async removeReport(report: IReport): Promise<void> {
    const isCanRemoved: boolean = await this.confirmService.confirm({
      title: 'Delete this report?',
      subtitle: '',
      loading: { primary: true },
      buttons: {
        primary: ['Delete', 'delete'],
        secondary: ['Cancel'],
      },
    });

    if (isCanRemoved) {
      this.dataService.removeReport(report);
    }
  }

  public afterRemoveReport(report: IReport): void {
    this.$tableRef.updateRows((rows: IPaginationData<IReport>) => {
      const items: IReport[] = rows.items.filter(r => r.id !== report.id);
      const totalItems: number = rows.totalItems - 1;

      return new PaginationData(items, totalItems);
    });

    this.confirmService.hidePopup();
    this.alerts.open('Report has been deleted');
    this.cdr.detectChanges();
  }

  public getTypeIcon(type: EnReportType): TReportTypeIcon {
    switch (type) {
      case EnReportType.Transactions:
        return 'transactions';

      case EnReportType.Payouts:
        return 'arrow_back';

      case EnReportType['Settlement reports']:
        return 'file_done';

      case EnReportType['Settlement statements']:
        return 'playlist_add_check_circle_black';
    }
  }

  protected isSettlementType(type: EnReportType): boolean {
    return (
      type === EnReportType['Settlement reports'] || type === EnReportType['Settlement statements']
    );
  }

  private afterReportCompleted(report: IReport): void {
    const update = (rows: IPaginationData<IReport>) => {
      const changedItemIndex: number = findIndexByProp(rows.items, 'id', report.id);

      const copiedItems: IReport[] = [...rows.items];
      copiedItems[changedItemIndex] = report;

      return new PaginationData(copiedItems, rows.totalItems);
    };

    this.$tableRef.updateRows(update);
  }
}
