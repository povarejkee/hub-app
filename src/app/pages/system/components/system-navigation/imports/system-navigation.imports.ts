import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { IconComponent } from '@noda-lib/assets/components';
import { ConditionPipe } from '@noda-lib/utils/pipes';
import { TuiHintDirective } from '@taiga-ui/core';

import { SystemTransactionsBalanceComponent } from '../../system-transactions-balance/system-transactions-balance.component';

export const SystemNavigationImports: Type<unknown>[] = [
  IconComponent,
  SystemTransactionsBalanceComponent,
  BooleanPipe,
  ConditionPipe,
  TuiHintDirective,
  RouterLink,
];
