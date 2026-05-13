import { TSortDirection } from '@noda-lib/utils/types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';

export type TPayoutsQuery = {
  orderBy?: TSortDirection;
} & object &
  IPage;
