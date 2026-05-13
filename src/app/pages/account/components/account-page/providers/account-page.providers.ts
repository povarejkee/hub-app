import { Provider } from '@angular/core';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountViewService } from '@page/account/services/account.view.service';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';

export const AccountPageProviders: Provider[] = [
  AccountDataService,
  AccountViewService,
  MerchantsItemDataService,
];
