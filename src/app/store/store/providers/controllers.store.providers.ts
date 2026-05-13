import { Provider } from '@angular/core';
import { AccountController } from '@store/modules/account/account.controller';
import { CardsWhitelistingController } from '@store/modules/cards-whitelisting/cards-whitelisting.controller';
import { DocumentsController } from '@store/modules/documents/documents.controller';
import { LocationsController } from '@store/modules/locations/locations.controller';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { PayoutsController } from '@store/modules/payouts/payouts.controller';
import { ReconciliationController } from '@store/modules/reconciliation/reconciliation.controller';
import { ReportsController } from '@store/modules/reports/reports.controller';
import { SettlementController } from '@store/modules/settlement/settlement.controller';
import { ShortLinksController } from '@store/modules/short-links/short-links.controller';
import { TransactionsController } from '@store/modules/transactions/transactions.controller';
import { TrustedPaymentsController } from '@store/modules/trusted-payments/trusted-payments.controller';
import { UsersController } from '@store/modules/users/users.controller';

export const controllersStoreProviders: Provider[] = [
  AccountController,
  CardsWhitelistingController,
  DocumentsController,
  LocationsController,
  MerchantsController,
  PayoutsController,
  ReconciliationController,
  ReportsController,
  SettlementController,
  ShortLinksController,
  TransactionsController,
  TrustedPaymentsController,
  UsersController,
];
