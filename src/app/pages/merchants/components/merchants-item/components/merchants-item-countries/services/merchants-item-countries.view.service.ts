import { Injectable } from '@angular/core';
import { ExtendsFactory, ServiceManager, State, TOnlyStreams } from '@noda-lib/utils/managers';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { BehaviorSubject } from 'rxjs';

import { MerchantsItemCountriesDB } from '../db/merchants-item-countries.db';
import { MerchantsItemCountriesViewFlags } from '../states/merchants-item-countries.view.flags';
import { TMerchantsItemViewCountries } from '../types/merchants-item-countries.types';

@Injectable()
export class MerchantsItemCountriesViewService extends ExtendsFactory(
  State({
    flags: MerchantsItemCountriesViewFlags,
    db: MerchantsItemCountriesDB,
  }),
  ServiceManager<TOnlyStreams, null, MerchantsItemCountriesViewService>(),
) {
  public countries$: BehaviorSubject<TMerchantsItemViewCountries> = new BehaviorSubject(null);

  public addToAvailableList(country: ICountry): void {
    const countries: TMerchantsItemViewCountries = this.getStreamValue('countries$');
    const available: ICountry[] = [country, ...countries.available];
    const excluded: ICountry[] = countries.excluded.filter(c => c.code !== country.code);

    this.setState('flags', 'isChangeCountriesList', true);
    this.emitToStream('countries$', { available, excluded });
  }

  public removeFromAvailableList(country: ICountry): void {
    const countries: TMerchantsItemViewCountries = this.getStreamValue('countries$');
    const available: ICountry[] = countries.available.filter(c => c.code !== country.code);
    const excluded: ICountry[] = [country, ...countries.excluded];

    this.setState('flags', 'isChangeCountriesList', true);
    this.emitToStream('countries$', { available, excluded });
  }

  public destroy(): void {
    this.resetStreams(['countries$']);
    this.resetStates(['flags']);
  }
}
