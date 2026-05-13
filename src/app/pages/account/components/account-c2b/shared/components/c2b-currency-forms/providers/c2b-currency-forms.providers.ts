import { Provider } from '@angular/core';

import { C2BCurrencyFormDataService } from '../services/c2b-currency-forms.data.service';
import { C2BCurrencyFormsViewService } from '../services/c2b-currency-forms.view.service';

export const C2BCurrencyFormsProviders: Provider[] = [
  C2BCurrencyFormDataService,
  C2BCurrencyFormsViewService,
];
