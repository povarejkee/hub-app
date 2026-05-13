import { IPage } from '@core/utils/pagination/interfaces/IPage';

export type TContractHistoryQuery = IPage &
  object & {
    merchantId?: string;
    orderBy?: string;
  };
