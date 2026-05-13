import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacySlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { FlagComponent } from '@core/modules/components/components/flag/flag.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { ShowForRolesDirective } from '@core/ui/roles/directives/show-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

import { MerchantsItemTransactionDetailsComponent } from '../../merchants-item-transaction-details/merchants-item-transaction-details.component';
import { MerchantsItemTransactionRefundsComponent } from '../../merchants-item-transaction-refunds/merchants-item-transaction-refunds.component';

export const MerchantsItemTransactionsImports: Type<unknown>[] = [
  MerchantsItemTransactionRefundsComponent,
  MerchantsItemTransactionDetailsComponent,
  ShadowComponent,
  FlagComponent,
  IconComponent,
  DefaultValuePipe,
  MatLegacySlideToggleModule,
  TableComponent,
  FormsModule,
  NgTemplateOutlet,
  AsyncPipe,
  ShowForRolesDirective,
];
