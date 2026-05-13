import { Provider } from '@angular/core';
import { MyMerchantsDataService } from '@page/my-merchants/services/my-merchants.data.service';
import { MyMerchantsViewService } from '@page/my-merchants/services/my-merchants.view.service';

export const MyMerchantsPageProviders: Provider[] = [
  MyMerchantsDataService,
  MyMerchantsViewService,
];
