import { Provider } from '@angular/core';
import { TrustedPaymentsDataService } from '@page/trusted-payments/services/trusted-payments.data.service';
import { TrustedPaymentsViewService } from '@page/trusted-payments/services/trusted-payments.view.service';

export const TrustedPaymentsPageProviders: Provider[] = [
  TrustedPaymentsDataService,
  TrustedPaymentsViewService,
];
