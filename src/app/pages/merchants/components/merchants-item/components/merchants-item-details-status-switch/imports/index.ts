import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { NotEqualPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiDataList, TuiDropdown } from '@taiga-ui/core';
import { TuiButtonLoading, TuiDataListDropdownManager } from '@taiga-ui/kit';

export const MerchantsItemDetailsStatusSwitchImports: Type<unknown>[] = [
  NotEqualPipe,
  BadgeComponent,
  EnumPipe,
  IconComponent,
  TuiButton,
  TuiButtonLoading,
  TuiDataListDropdownManager,
  ...TuiDataList,
  ...TuiDropdown,
];
