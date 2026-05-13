import { Provider } from '@angular/core';
import { PayoutsDataService } from '@page/payouts/services/payouts.data.service';
import { PayoutsViewService } from '@page/payouts/services/payouts.view.service';

export const PayoutsPageProviders: Provider[] = [PayoutsDataService, PayoutsViewService];
