import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';

import { TransactionsDataService } from '../../services/transactions.data.service';
import { TransactionsPageImports } from './imports/transactions-page.imports';
import { TransactionsPageProviders } from './providers/transactions-page.providers';

@Component({
    selector: 'ng-reconciliation-page',
    templateUrl: './transactions-page.component.html',
    styleUrls: ['./transactions-page.component.scss'],
    imports: TransactionsPageImports,
    providers: TransactionsPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionsPageComponent implements OnDestroy {
  constructor(private dataService: TransactionsDataService) {}

  ngOnDestroy() {
    this.dataService.destroy();
  }
}
