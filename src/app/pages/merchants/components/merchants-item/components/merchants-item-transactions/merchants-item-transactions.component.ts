import { ChangeDetectionStrategy, Component, Signal, TemplateRef, viewChild } from '@angular/core';
import { MatLegacySlideToggleChange as MatSlideToggleChange } from '@angular/material/legacy-slide-toggle';
import { Params } from '@angular/router';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TSignalState } from '@noda-lib/utils/managers';
import { TransactionsDB } from '@page/transactions/db/transactions.db';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { Observable } from 'rxjs';

import { MerchantsItemDataService } from '../../services/merchants-item.data.service';
import { MerchantsItemViewService } from '../../services/merchants-item.view.service';
import { MerchantsItemDataFlags } from '../../states/merchants-item.data.flags';
import { MerchantItemViewFlags } from '../../states/merchants-item.view.flags';
import { MerchantsItemTransactionsImports } from './imports/merchants-item-transactions.imports';

@Component({
    selector: 'ng-merchants-item-transactions',
    templateUrl: './merchants-item-transactions.component.html',
    styleUrls: ['./merchants-item-transactions.component.scss'],
    imports: MerchantsItemTransactionsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemTransactionsComponent {
  public transactions$: TableRowsRequest$<ITransaction> = this.dataService.getTransactions();
  public transaction$: Observable<ITransactionDetails> = this.dataService.getStream('transaction$');

  public columns: TableColumn[] = getDataFromDB(TransactionsDB, ['table', 'columns']);

  public dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');
  public viewFlags: TSignalState<MerchantItemViewFlags> =
    this.viewService.getFullSignalState('flags');

  private readonly $tableRef: Signal<TableComponent> = viewChild('tableRef', {
    read: TableComponent,
  });
  private readonly defaultCellTpl: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private readonly methodCellTpl: Signal<TemplateRef<any>> = viewChild('methodCellTpl');
  private readonly statusCellTpl: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private readonly orderIdCellTpl: Signal<TemplateRef<any>> = viewChild('orderIdCellTpl');
  private readonly countryTpl: Signal<TemplateRef<any>> = viewChild('countryTpl');

  constructor(
    private dataService: MerchantsItemDataService,
    private viewService: MerchantsItemViewService,
  ) {}

  public getCellTemplate(columnName: string): TemplateRef<any> {
    switch (columnName) {
      case 'orderId': {
        return this.orderIdCellTpl();
      }
      case 'status': {
        return this.statusCellTpl();
      }
      case 'country': {
        return this.countryTpl();
      }
      case 'method': {
        return this.methodCellTpl();
      }
      default: {
        return this.defaultCellTpl();
      }
    }
  }

  public getTransaction(transaction: ITransaction): void {
    if (!this.dataFlags.isLoadTransactionDetails()) {
      this.viewService.setSignalState('flags', 'isShowTransactionDetailsModal', true);
      this.dataService.getTransactionDetails(transaction.originalPaymentId);
    }
  }

  public closeTransactionDetailsModal(): void {
    this.viewService.setSignalState('flags', 'isShowTransactionDetailsModal', false);
    this.dataService.emitToStream('transaction$', null);
  }

  public setShowNotAttemptedTransactions({
    checked: showNotAttemptedTransactions,
  }: MatSlideToggleChange): void {
    if (showNotAttemptedTransactions) {
      this.$tableRef().setParams({ showNotAttemptedTransactions });
    } else {
      const clearedParams: Params = {
        ...this.$tableRef().getCurrentQuery(),
        showNotAttemptedTransactions: null,
      };

      this.$tableRef().setParams(clearedParams);
    }
  }
}
