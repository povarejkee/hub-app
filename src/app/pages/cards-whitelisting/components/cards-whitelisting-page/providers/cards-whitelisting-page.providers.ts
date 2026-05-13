import { Provider } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CardsWhitelistingDataService } from '@page/cards-whitelisting/services/cards-whitelisting.data.service';
import { MerchantCardsWhitelistingDataService } from '@page/cards-whitelisting/services/merchant-cards-whitelisting.data.service';
import { TWhitelistingRouteData } from '@page/cards-whitelisting/types/cards-whitelisting.types';
import { CardsWhitelistingController } from '@store/modules/cards-whitelisting/cards-whitelisting.controller';

export const CardsWhitelistingPageProviders: Provider[] = [
  {
    provide: CardsWhitelistingDataService,
    useFactory: (route: ActivatedRoute, controller: CardsWhitelistingController) => {
      const { merchantStoreKey } = route.snapshot.data as TWhitelistingRouteData;
      if (merchantStoreKey === 'accountMerchant') {
        return new CardsWhitelistingDataService(controller);
      }

      return new MerchantCardsWhitelistingDataService(controller);
    },
    deps: [ActivatedRoute, CardsWhitelistingController],
  },
];
