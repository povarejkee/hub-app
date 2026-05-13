import { Provider } from '@angular/core';

import { MerchantsItemCountriesDataService } from '../../../services/merchants-item-countries.data.service';
import { MerchantsItemCountriesViewService } from '../../../services/merchants-item-countries.view.service';

export const MerchantsItemCountriesProviders: Provider[] = [
  MerchantsItemCountriesDataService,
  MerchantsItemCountriesViewService,
];
