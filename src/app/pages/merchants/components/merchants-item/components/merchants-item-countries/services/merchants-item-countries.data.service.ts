import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { LocationsController } from '@store/modules/locations/locations.controller';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { TMerchantCountriesBody } from '@store/modules/merchants/types/merchants.types';
import { BehaviorSubject, forkJoin, Observable } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';

import { MerchantsItemCountriesDataFlags } from '../states/merchants-item-countries.data.flags';
import {
  TMerchantCountriesMap,
  TMerchantsItemCountriesDataActions,
} from '../types/merchants-item-countries.types';

@Injectable()
export class MerchantsItemCountriesDataService extends ExtendsFactory(
  State({
    flags: MerchantsItemCountriesDataFlags,
  }),
  ServiceManager<
    TFullManagers,
    TMerchantsItemCountriesDataActions,
    MerchantsItemCountriesDataService
  >(),
) {
  public countries$: BehaviorSubject<TMerchantCountriesMap> = new BehaviorSubject(null);

  constructor(
    private merchantsController: MerchantsController,
    private locationsController: LocationsController,
  ) {
    super();
  }

  public getMerchantCountries(merchantId: string): void {
    this.setState('flags', 'isLoadingCountries', true);

    const next = (countriesMap: TMerchantCountriesMap) => {
      this.setState('flags', 'isLoadingCountries', false);
      this.emitToStream('countries$', countriesMap);
      this.action(new ServiceAction('get-countries', countriesMap));
    };

    const allCountries: Observable<ICountry[]> = this.locationsController
      .getCountries()
      .pipe(filter(Boolean), take(1));
    const excludedCountries: Observable<ICountry[]> = this.merchantsController
      .getMerchantCountries(merchantId)
      .pipe(map(({ excluded }: TMerchantCountriesBody) => excluded));

    forkJoin({
      allCountries,
      excludedCountries,
    })
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public updateMerchantCountries(merchantId: string, countries: ICountry[]): void {
    this.setState('flags', 'isUpdatedCountries', true);

    const next = ({ excluded: excludedCountries }: TMerchantCountriesBody) => {
      const { allCountries }: TMerchantCountriesMap = this.getStreamValue('countries$');
      const countriesMap: TMerchantCountriesMap = {
        allCountries,
        excludedCountries,
      };

      this.setState('flags', 'isUpdatedCountries', false);
      this.emitToStream('countries$', countriesMap);
      this.action(new ServiceAction('update-countries', countriesMap));
    };

    this.merchantsController
      .updateMerchantCountries(merchantId, {
        excluded: countries,
      })
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public destroy(): void {
    this.unsubscribe();
    this.resetStreams(['countries$']);
    this.resetStates(['flags']);
  }
}
