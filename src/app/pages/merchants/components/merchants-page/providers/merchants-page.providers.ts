import { Provider } from '@angular/core';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountViewService } from '@page/account/services/account.view.service';
import { MerchantsDataService } from '@page/merchants/services/merchants.data.service';
import { MerchantsViewService } from '@page/merchants/services/merchants.view.service';

import { MerchantsItemDataService } from '../../merchants-item/services/merchants-item.data.service';
import { MerchantsItemViewService } from '../../merchants-item/services/merchants-item.view.service';

export const MerchantsPageProviders: Provider[] = [
  MerchantsDataService,
  MerchantsViewService,
  MerchantsItemDataService,
  MerchantsItemViewService,
  AccountDataService,
  AccountViewService,
];
