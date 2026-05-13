import { Params } from '@angular/router';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TFormControl, TInput, TMask, TNumberMask } from '@core/modules/form/types/form.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { ServiceAction, RequestError, TErrorEvent } from '@noda-lib/utils/managers';
import { Observable } from 'rxjs';

export type TSortAction = 'sort_asc' | 'sort_desc' | 'unsort';

export type TableHeaderMenuAction = TSortAction | 'filter' | 'hide' | 'show_columns';

export type TableRowsRequest$<Row extends object = any> = (
  query?: Params,
) => Observable<IPaginationData<Row>>;

export type TableAction<Row = unknown> = ServiceAction<'fetch', IPaginationData<Row>>;

export type TableActionError = RequestError<TErrorEvent<TableAction['type']>, any>;

export type TableFilterOptionParams = {
  // all
  controlType: TFormControl;
  shouldEmitCallback?: (value: any) => boolean;
  // input-text
  type?: Extract<TInput, 'number' | 'text'>;
  mask?: string;
  dropSpecialCharacters?: boolean;
  allowNegativeNumbers?: boolean;
  // input-text & input-number
  maskType?: TMask | TNumberMask;
  // input-number
  float?: number;
  // select
  options?: SelectOption[];
  defaultValue?: any;
  // date-range
  setCustomDateKey?: boolean;
};

export type TLoaderContentMode = 'small' | 'standard';

export type TTableUpdateRowsCb = (rows: IPaginationData<any>) => IPaginationData<any>;

export type TNonFilterParam =
  | 'isTest'
  | 'orderBy'
  | 'pageNumber'
  | 'pageSize'
  | 'showNotAttemptedTransactions';

export type TGetCurrentFilterReturnType = Omit<Params, TNonFilterParam>;
