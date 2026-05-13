import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { HorizontalCardComponent } from '@core/ui/horizontal-card/horizontal-card.component';
import { IconComponent } from '@noda-lib/assets/components';
import { ConditionPipe } from '@noda-lib/utils/pipes';
import { TuiDataList } from '@taiga-ui/core';

export const SettlementCurrenciesCardImports: Type<unknown>[] = [
  IconComponent,
  HorizontalCardComponent,
  ...TuiDataList,
  ConditionPipe,
  EnumPipe,
];
