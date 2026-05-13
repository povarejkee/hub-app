import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { TSortDirection } from '@noda-lib/utils/types';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';

import { IMerchantLimits } from '../interfaces/IMerchantLimits';

export type MerchantsQuery = IPage &
  object & {
    orderBy?: TSortDirection;
  };

export type KYCQuery = IPage;

export type TMerchantCountriesBody = {
  excluded: Array<ICountry>;
};

export type TDocumentStatus = 'Done' | 'In review' | 'Rejected' | 'Requested';

export type TMerchantLimitsBody = Omit<IMerchantLimits, 'id'>;
