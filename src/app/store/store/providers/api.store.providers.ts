import { Provider } from '@angular/core';
import { AccountApiService } from '@store/modules/account/account.api.service';
import { CardsWhitelistingApiService } from '@store/modules/cards-whitelisting/cards-whitelisting.api.service';
import { DocumentsApiService } from '@store/modules/documents/documents.api.service';
import { LocationsApiService } from '@store/modules/locations/locations.api.service';
import { MerchantsApiService } from '@store/modules/merchants/merchants.api.service';
import { OnboardingV2ApiService } from '@store/modules/onboardingV2/onboarding.api.service';
import { PayoutsApiService } from '@store/modules/payouts/payouts.api.service';
import { ReconciliationApiService } from '@store/modules/reconciliation/reconciliation.api.service';
import { ReportsApiService } from '@store/modules/reports/reports.api.service';
import { SettlementApiService } from '@store/modules/settlement/settlement.api.service';
import { ShortLinksApiService } from '@store/modules/short-links/short-links.api.service';
import { TransactionsApiService } from '@store/modules/transactions/transactions.api.service';
import { TrustedPaymentsApiService } from '@store/modules/trusted-payments/trusted-payments.api.service';
import { UsersApiService } from '@store/modules/users/users.api.service';
import { WelcomeApiService } from '@store/modules/welcome/welcome.api.service';

export const apiStoreProviders: Provider[] = [
  AccountApiService,
  CardsWhitelistingApiService,
  DocumentsApiService,
  LocationsApiService,
  MerchantsApiService,
  OnboardingV2ApiService,
  PayoutsApiService,
  ReconciliationApiService,
  ReportsApiService,
  SettlementApiService,
  ShortLinksApiService,
  TransactionsApiService,
  TrustedPaymentsApiService,
  UsersApiService,
  OnboardingV2ApiService,
  WelcomeApiService,
];
