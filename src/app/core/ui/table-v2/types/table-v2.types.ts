import { Params } from '@angular/router';
import { ServiceAction } from '@noda-lib/utils/managers';
import { Observable } from 'rxjs';

export type TableRowsRequestV2$<Row extends object = any> = (query?: Params) => Observable<Row[]>;

export type TableAction<Row = unknown> = ServiceAction<'fetch', Row>;

export type TNonFilterParam =
  | 'isTest'
  | 'orderBy'
  | 'pageNumber'
  | 'pageSize'
  | 'showNotAttemptedTransactions';

export type TGetCurrentFilterReturnType = Omit<Params, TNonFilterParam>;

export type TTableUpdateRowsCb = (rows: any) => any;

export type TInsertType = 'beginning' | 'end';

export type TTableLoaderMode = 'default' | 'small';
