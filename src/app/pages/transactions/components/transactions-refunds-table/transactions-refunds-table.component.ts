import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { getTotalRefundsAmount } from '@page/transactions/handlers/transactions.handlers';
import { TransactionsDataService } from '@page/transactions/services/transactions.data.service';
import { TransactionsViewService } from '@page/transactions/services/transactions.view.service';
import { TransactionsDataFlags } from '@page/transactions/states/transactions.data.flags';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';

import { TransactionsRefundsTableImports } from './imports/transactions-refunds-table.imports';

@Component({
    selector: 'ng-transactions-refunds-table',
    templateUrl: './transactions-refunds-table.component.html',
    styleUrls: ['./transactions-refunds-table.component.scss'],
    imports: TransactionsRefundsTableImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionsRefundsTableComponent {
  private dataFlags: TransactionsDataFlags = this.dataService.getFullState('flags');

  public refunds$: TableRowsRequest$<ITransactionRefund> = this.dataService.getRefunds(
    this.dataFlags.isTest,
  );

  public columns: TableColumn[] = this.viewService.getDataFromDB(['refunds', 'table', 'columns']);

  @Input('transaction')
  public transaction: ITransactionDetails;
  @Input('loading') public loading: boolean = false;

  @Output('toggleForm')
  private _toogleForm: EventEmitter<void> = new EventEmitter<void>();

  @ViewChild('tableRef', { read: TableComponent })
  public tableRef$: TableComponent;
  @ViewChild('defaultCellTpl', { read: TemplateRef })
  public defaultCellTpl: TemplateRef<any>;
  @ViewChild('statusCellTpl', { read: TemplateRef })
  public statusCellTpl: TemplateRef<any>;

  constructor(
    private dataService: TransactionsDataService,
    private viewService: TransactionsViewService,
  ) {}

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

  public get actionMessage(): string {
    const isNotDoneTransaction: boolean = this.transaction.paymentInfo.status !== 'Done';
    const totalAmount: number = this.getRefundsTotalAmount();
    const isFully: boolean = totalAmount >= this.transaction.paymentInfo.amount;

    switch (true) {
      case isNotDoneTransaction: {
        return "This transaction cannot be refunded because of it's Status";
      }
      case isFully: {
        return 'This transaction was fully refunded';
      }
      default: {
        return null;
      }
    }
  }

  public getRefundsTotalAmount(): number {
    const refunds: IPaginationData<ITransactionRefund> = this.tableRef$?.getRows();

    return getTotalRefundsAmount(refunds?.items);
  }

  public get disabledMakeRefundBtn(): boolean {
    return Boolean(this.actionMessage) || this.loading;
  }

  public toggleForm(): void {
    this._toogleForm.emit();
  }

  public addRefund(refund: ITransactionRefund): void {
    this.tableRef$.addRow(refund);
  }
}
