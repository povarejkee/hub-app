import { ChangeDetectionStrategy, Component, inject, TemplateRef, ViewChild } from '@angular/core';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ITableComponent } from '@core/ui/table/interfaces/ITableComponent';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { TSignalState } from '@noda-lib/utils/managers';
import { ReconciliationDataService } from '@page/reconciliation/services/reconciliation.data.service';
import { ReconciliationViewService } from '@page/reconciliation/services/reconciliation.view.service';
import { ReconciliationViewFlags } from '@page/reconciliation/states/reconciliation.view.flags';
import { TReconciliationActions } from '@page/reconciliation/types/reconciliation.types';
import { EnReconciliationStatus } from '@store/modules/reconciliation/enums/reconciliation.enums';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';

import { ReconciliationTableImports } from './imports/reconciliation-table.imports';

@UntilDestroy()
@Component({
  selector: 'ng-reconciliation-table',
  templateUrl: './reconciliation-table.component.html',
  styleUrls: ['./reconciliation-table.component.scss'],
  imports: ReconciliationTableImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReconciliationTableComponent {
  private readonly alerts: AlertService = inject(AlertService);

  public reconciliations$: TableRowsRequest$<IReconciliation> =
    this.dataService.getReconciliations();

  public columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);

  public viewFlags: TSignalState<ReconciliationViewFlags> =
    this.viewService.getFullSignalState('flags');

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private $defaultCellTpl: TemplateRef<null>;

  @ViewChild('bankIdCellTpl', { read: TemplateRef })
  private $bankIdCellTpl: TemplateRef<null>;

  @ViewChild('bankStatusCellTpl', { read: TemplateRef })
  private $bankStatusCellTpl: TemplateRef<null>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  private $statusCellTpl: TemplateRef<null>;

  @ViewChild('actionsCellTpl', { read: TemplateRef })
  private $actionsCellTpl: TemplateRef<null>;

  @ViewChild('tableRef', { read: TableComponent })
  private $tableRef: ITableComponent;

  constructor(
    private dataService: ReconciliationDataService,
    private viewService: ReconciliationViewService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TReconciliationActions) => {
        switch (action.type) {
          case 'save-reconciliation': {
            this.afterSave(action.payload);
            break;
          }
        }
      });
  }

  private afterSave(reconciliation: IReconciliation): void {
    const alertText: string = this.getSuccessAlertText(reconciliation.status);
    const tableFilterStatus: string = this.$tableRef.getFromParams('status');

    if (tableFilterStatus) {
      this.$tableRef.forceFetch();
    } else {
      this.$tableRef.editRow(reconciliation, 'id');
    }

    this.alerts.open(alertText);
    this.closeDetailsModal();
  }

  public getCellTemplate(columnName: string): TemplateRef<null> {
    switch (columnName) {
      case 'bankTransactionStatus':
        return this.$bankStatusCellTpl;

      case 'status':
        return this.$statusCellTpl;

      case 'actions':
        return this.$actionsCellTpl;

      default: {
        return this.$defaultCellTpl;
      }
    }
  }

  public openReconciliationDetailsModal(reconciliationItem: IReconciliation): void {
    this.viewService.setSignalState('flags', 'isShowItemModal', true);
    this.dataService.getReconciliationById(reconciliationItem.id);
  }

  public closeDetailsModal(): void {
    this.viewService.setSignalState('flags', 'isShowItemModal', false);
    this.dataService.resetStreams(['reconciliation$']);
  }

  public editReconciliationItem(event: MouseEvent, reconciliationItem: IReconciliation): void {
    event.stopPropagation();

    this.openReconciliationDetailsModal(reconciliationItem);
    this.viewService.setSignalState('state', 'modalMode', 'editable');
  }

  private getSuccessAlertText(status: EnReconciliationStatus): string {
    switch (status) {
      case EnReconciliationStatus.Unallocated:
        return 'Transaction has been marked as ‘UNALLOCATED’';

      case EnReconciliationStatus.Allocated:
        return 'Transaction has been successfully allocated';

      default:
        return 'Transaction has been successfully unreconciled';
    }
  }
}
