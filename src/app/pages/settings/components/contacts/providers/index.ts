import { Provider } from '@angular/core';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { provideApiHub } from '@noda-lib/utils/http';

import { ContactsApiHub } from '../api';
import { ContactsDataService } from '../services/contacts.data.service';
import { ContactsFormService } from '../services/contacts.form.service';

export const ContactsProviders: Provider[] = [
  ContactsDataService,
  ContactsFormService,
  OverrideErrorStrategyService,
  provideApiHub(ContactsApiHub),
];
