import { ServiceAction } from '@noda-lib/utils/managers';
import { TSortDirection } from '@noda-lib/utils/types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IReseller } from '@store/modules/merchants/interfaces/IReseller';

export type MyMerchantsQuery = {
  orderBy: TSortDirection;
} & object &
  IPage;

export type TMyMerchantsActions = ServiceAction<'invite-reseller', IReseller>;
