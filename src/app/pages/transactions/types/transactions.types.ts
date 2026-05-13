import { IOption } from '@core/interfaces/IOption';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TFormControl, TInput } from '@core/modules/form/types/form.types';
import { TMaterialTabelColumn } from '@core/modules/material/material.types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { ServiceAction } from '@noda-lib/utils/managers';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';

import { ITransaction } from '../../../store/modules/transactions/interfaces/ITransaction';

// transactions-table-component
export type TransactionTableActionSort = 'sort_asc' | 'sort_desc' | 'unsort';
export type TransactionTableActionType =
  | TransactionTableActionSort
  | 'filter'
  | 'hide'
  | 'show_columns';

export type TransactionHeaderOption = IOption<['title'], { type: TransactionTableActionType }>;
export type TransactionTableColumn = {
  id: string;
  filter: boolean;
  active: boolean;
};
export type TransactionColumn = TMaterialTabelColumn<ITransaction> & TransactionTableColumn;

export type TransactionActions =
  | ServiceAction<'create-refund', ITransactionRefund>
  | ServiceAction<'fetch', IPaginationData<ITransaction>>
  | ServiceAction<'generate-report'>
  | ServiceAction<'get-by-id', ITransaction>;

export type TransactionFilterOption = {
  id: string;
  params: {
    // all
    controlType: TFormControl;
    // input-text
    type?: Extract<TInput, 'number' | 'text'>;
    mask?: string;
    // select
    options?: SelectOption[];
  };
};

export type TransactionRefundsQuery = IPage;

export type TransactionDetails = {
  valueParsers: Map<string, (v: any) => string>;
  titles: Map<string, string>;
  labels: { [key in keyof ITransactionDetails]: Map<string, string> };
  hints: Map<string, (t: unknown) => string>;
};

// transactions-table-component
