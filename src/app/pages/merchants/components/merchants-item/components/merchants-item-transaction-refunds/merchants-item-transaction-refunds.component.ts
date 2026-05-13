import { ChangeDetectionStrategy, Component, TemplateRef, ViewChild } from '@angular/core';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TransactionsDB } from '@page/transactions/db/transactions.db';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';

import { MerchantsItemDataService } from '../../services/merchants-item.data.service';
import { MerchantsItemTransactionRefundsImports } from './imports/merchants-item-transaction-refunds.imports';

@Component({
    selector: 'ng-merchants-item-transaction-refunds',
    templateUrl: './merchants-item-transaction-refunds.component.html',
    styleUrls: ['./merchants-item-transaction-refunds.component.scss'],
    imports: MerchantsItemTransactionRefundsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemTransactionRefundsComponent {
  public refunds$: TableRowsRequest$<ITransactionRefund> = this.dataService.getTransactionRefunds();

  public columns: TableColumn[] = getDataFromDB(TransactionsDB, ['refunds', 'table', 'columns']);

  @ViewChild('tableRef', { read: TableComponent })
  public tableRef$: TableComponent;
  @ViewChild('defaultCellTpl', { read: TemplateRef })
  public defaultCellTpl: TemplateRef<any>;
  @ViewChild('statusCellTpl', { read: TemplateRef })
  public statusCellTpl: TemplateRef<any>;

  constructor(private dataService: MerchantsItemDataService) {}

  public getCellTemplate(columnDef: string): TemplateRef<any> {
    switch (columnDef) {
      case 'status': {
        return this.statusCellTpl;
      }
      default: {
        return this.defaultCellTpl;
      }
    }
  }
}
