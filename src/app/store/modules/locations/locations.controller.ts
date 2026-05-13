import { Injectable } from '@angular/core';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';

import { ICountry } from './interfaces/ICountry';
import { IGeolocation } from './interfaces/IGeolocation';
import { ILocation } from './interfaces/ILocation';
import { IUserLocation } from './interfaces/IUserLocation';
import { LocationsApiService } from './locations.api.service';
import { LocationsControllerFlags } from './states/locations.controller.flags';
import {
  LocationCityQuery,
  LocationCountryQuery,
  LocationStateQuery,
} from './types/locations.types';

@Injectable()
export class LocationsController extends ExtendsFactory(
  State({ flags: LocationsControllerFlags }),
) {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(private locationService: LocationsApiService) {
    super();
  }

  public getLocations(): Observable<ILocation[]> {
    const isLoad: boolean = this.getState('flags', 'isLoadLocations');

    if (!isLoad) {
      this.setState('flags', 'isLoadLocations', true);

      this.locationService.getLocations().subscribe((locations: ILocation[]) => {
        this.rootStore.store.patch({ locations });
      });
    }

    return this.rootStore.store.toRx('locations');
  }

  public getLocationByIP(): Observable<IUserLocation> {
    const isLoad: boolean = this.getState('flags', 'isLoadLocation');

    if (!isLoad) {
      this.setState('flags', 'isLoadLocation', true);

      this.locationService.getLocationByIP().subscribe((userLocation: IUserLocation) => {
        this.rootStore.store.patch({ userLocation });
      });
    }

    return this.rootStore.store.toRx('userLocation');
  }

  public getCountries(query: LocationCountryQuery = null): Observable<ICountry[]> {
    const isLoad: boolean = this.getState('flags', 'isLoadCountries');

    if (!isLoad) {
      this.setState('flags', 'isLoadCountries', true);

      this.locationService
        .getCountries(query, '@/locations/countries')
        .subscribe((countries: ICountry[]) => {
          this.rootStore.store.patch({ countries });
        });
    }

    return this.rootStore.store.toRx('countries');
  }

  public getStates(query: LocationStateQuery): Observable<IGeolocation[]> {
    return this.locationService.getStates(query);
  }

  public getCities(query: LocationCityQuery): Observable<IGeolocation[]> {
    return this.locationService.getCities(query);
  }

  public getCountry(country: string): Observable<ICountry> {
    return this.locationService.getCountry(country);
  }

  public getCountryState(state: string, countryCode: string): Observable<IGeolocation> {
    return this.locationService.getState(state, countryCode);
  }

  public getCity(city: string, country: string): Observable<IGeolocation> {
    return this.locationService.getCity(city, country);
  }

  // Redesign
}
