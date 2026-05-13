import { Provider } from '@angular/core';
import { TransactionsDataService } from '@page/transactions/services/transactions.data.service';
import { TransactionsViewService } from '@page/transactions/services/transactions.view.service';

export const TransactionsPageProviders: Provider[] = [
  TransactionsDataService,
  TransactionsViewService,
];
