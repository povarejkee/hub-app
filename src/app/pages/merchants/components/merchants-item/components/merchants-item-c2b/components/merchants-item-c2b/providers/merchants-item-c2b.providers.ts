import { Provider } from '@angular/core';

import { MerchantsItemC2BDataService } from '../../../services/merchants-item-c2b.data.service';
import { MerchantsItemC2BViewService } from '../../../services/merchants-item-c2b.view.service';

export const MerchantsItemC2BProviders: Provider[] = [
  MerchantsItemC2BDataService,
  MerchantsItemC2BViewService,
];
