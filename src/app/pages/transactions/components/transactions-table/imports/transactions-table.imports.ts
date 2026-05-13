import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacySlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FlagComponent } from '@core/modules/components/components/flag/flag.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { FormSliderComponent } from '@core/modules/form/components/form-slider/form-slider.component';
import { ShowForRolesDirective } from '@core/ui/roles/directives/show-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe, NotEqualPipe, TypeParser } from '@noda-lib/utils/pipes';
import { TuiHintDirective } from '@taiga-ui/core';

import { TransactionsItemComponent } from '../../transactions-item/transactions-item.component';
import { TransactionsRefundsComponent } from '../../transactions-refunds/transactions-refunds.component';

export const TransactionsTableImports: Type<unknown>[] = [
  TransactionsRefundsComponent,
  TransactionsItemComponent,
  ShadowComponent,
  FlagComponent,
  IconComponent,
  DefaultValuePipe,
  ButtonComponent,
  TuiHintDirective,
  MatLegacySlideToggleModule,
  FormSliderComponent,
  FormsModule,
  TypeParser,
  NotEqualPipe,
  TableComponent,
  NgTemplateOutlet,
  ShowForRolesDirective,
  AsyncPipe,
];
