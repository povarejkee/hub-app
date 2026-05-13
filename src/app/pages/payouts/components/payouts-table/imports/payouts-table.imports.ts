import { AsyncPipe, CurrencyPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { HideForRolesDirective } from '@core/ui/roles/directives/hide-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { CurrencySymbolPipe, DefaultValuePipe } from '@noda-lib/utils/pipes';

import { PayoutsPaymentInstructionComponent } from '../../payouts-payment-instruction/payouts-payment-instruction.component';

export const PayoutsTableImports: Type<unknown>[] = [
  PayoutsPaymentInstructionComponent,
  ShadowComponent,
  IconComponent,
  EnumPipe,
  DefaultValuePipe,
  ButtonComponent,
  CurrencyPipe,
  CurrencySymbolPipe,
  AsyncPipe,
  TableComponent,
  LoaderDirective,
  HideForRolesDirective,
  NgTemplateOutlet,
  LoaderDirective,
  MatTooltipModule,
];
