import { IOption } from '@core/interfaces/IOption';
import { RangeValue } from '@core/modules/form/classes/RangeValue';
import { AlertModel } from '@core/modules/services/alert/classes/AlertModel';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { ServiceAction } from '@noda-lib/utils/managers';
import { Store } from '@noda-lib/utils/store';
import { TReportSignalRAction } from '@page/reports/types/reports.types';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsMaf } from '@store/modules/documents/interfaces/IDocumentsMaf';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { ITransactionsBalance } from '@store/modules/transactions/interfaces/ITransactionsBalance';
import { RootStore } from '@store/store/classes/Store.model';
import { TCurrency } from '@store/types/store.types';

export type TSystemNotificationActions = TReportSignalRAction;
export type TSystemNotificationAlerts = {
  [Key in TSystemNotificationActions['type']]: AlertModel;
};

export type TNavItem =
  | 'account'
  | 'integration'
  | 'logout'
  | 'merchants-list'
  | 'my-merchants'
  | 'settings'
  | 'transactions';

export type TNavOption = IOption<['title', 'icon', 'url']>;
export type TSystemActions =
  | ServiceAction<'get-documents', IPaginationData<IDocument>>
  | ServiceAction<'get-maf', IDocumentsMaf>
  | ServiceAction<'get-merchant', IMerchant>;

export type TransactionsWeeksBalance = {
  previousWeek: {
    balance: ITransactionsBalance;
    period: RangeValue;
  };
  currentWeek: TransactionsWeeksBalance['previousWeek'];
};

export type TransactionTemplateBalance = {
  current: TransactionTemplateBalanceValue;
  previous: TransactionTemplateBalanceValue;
};

export type TransactionTemplateBalanceValue = {
  amount: string;
  currency: TCurrency;
  period?: string;
};

export type TFilterOptionsFunction = (
  options: TNavOption[],
  store: Store<RootStore>,
) => TNavOption[];
