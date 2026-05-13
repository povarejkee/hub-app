import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TransactionsDataService } from '@page/transactions/services/transactions.data.service';
import { ITransactionStatuses } from '@store/modules/transactions/interfaces/ITransactionStatuses';
import { Observable } from 'rxjs';

import { TransactionTimeLineImports } from './imports/transaction-time-line.imports';

@Component({
    selector: 'ng-transaction-time-line',
    templateUrl: './transaction-time-line.component.html',
    styleUrls: ['./transaction-time-line.component.scss'],
    imports: TransactionTimeLineImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionTimeLineComponent {
  public trackingStatuses$: Observable<ITransactionStatuses> =
    this.dataService.getStream('trackingStatuses$');

  constructor(private dataService: TransactionsDataService) {}
}
