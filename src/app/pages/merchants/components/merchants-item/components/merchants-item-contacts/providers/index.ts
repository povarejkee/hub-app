import { Provider } from '@angular/core';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { provideApiHub } from '@noda-lib/utils/http';

import { MerchantsItemContactsApiHub } from '../api';
import { MerchantsItemContactsDataService } from '../services/merchants-item-contacts.data.service';
import { MerchantsItemContactsFormService } from '../services/merchants-item-contacts.form.service';

export const MerchantsItemContactsProviders: Provider[] = [
  MerchantsItemContactsDataService,
  OverrideErrorStrategyService,
  MerchantsItemContactsFormService,
  provideApiHub(MerchantsItemContactsApiHub),
];
