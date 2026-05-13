import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

import { AccountC2BBankStatementComponent } from '../../account-c2b-bank-statement/account-c2b-bank-statement.component';
import { AccountC2BCurrenciesComponent } from '../../account-c2b-currencies/account-c2b-currencies.component';
import { AccountC2BSettingsComponent } from '../../account-c2b-settings/account-c2b-settings.component';
import { AccountC2BSettlementComponent } from '../../account-c2b-settlement/account-c2b-settlement.component';
import { AccountC2BStartComponent } from '../../account-c2b-start/account-c2b-start.component';
import { AccountC2BWaitingComponent } from '../../account-c2b-waiting/account-c2b-waiting.component';

export const AccountC2BPageImports: Type<unknown>[] = [
  AccountC2BBankStatementComponent,
  AccountC2BSettingsComponent,
  AccountC2BCurrenciesComponent,
  AccountC2BSettlementComponent,
  AccountC2BWaitingComponent,
  AccountC2BStartComponent,
  DeactivateDirective,
  BooleanPipe,
  AsyncPipe,
  LoaderDirective,
  ReactiveFormsModule,
  FormsModule,
];
