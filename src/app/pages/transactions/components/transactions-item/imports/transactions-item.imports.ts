import { KeyValuePipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { ConditionPipe, ExistPipe } from '@noda-lib/utils/pipes';

import { TransactionTimeLineComponent } from '../../transaction-time-line/transaction-time-line.component';

export const TransactionsItemImports: Type<unknown>[] = [
  FormInputComponent,
  FormsModule,
  ConditionPipe,
  ExistPipe,
  KeyValuePipe,
  BooleanPipe,
  TransactionTimeLineComponent,
  IconComponent,
  LoaderDirective,
  MatTooltipModule,
];
