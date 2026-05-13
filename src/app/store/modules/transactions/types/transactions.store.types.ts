import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { TSortDirection } from '@noda-lib/utils/types';

export type TransactionsQuery = IPage &
  object & {
    orderBy?: TSortDirection;
    isTest?: boolean;
    showNotAttemptedTransactions?: boolean;
  };
