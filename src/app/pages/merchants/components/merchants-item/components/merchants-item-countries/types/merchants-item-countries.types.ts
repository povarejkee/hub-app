import { ServiceAction } from '@noda-lib/utils/managers';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';

// * View Service
export type TMerchantsItemCountriesType = 'available' | 'excluded';
export type TMerchantsItemViewCountries = Record<
  TMerchantsItemCountriesType,
  ICountry[]
>;

// * Data Service
export type TMerchantCountriesMap = {
  allCountries: ICountry[];
  excludedCountries: ICountry[];
};
export type TMerchantsItemCountriesDataActions =
  | ServiceAction<'get-countries', TMerchantCountriesMap>
  | ServiceAction<'update-countries', TMerchantCountriesMap>;
