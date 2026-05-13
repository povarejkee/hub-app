import { Type } from '@angular/core';
import { IconComponent } from '@noda-lib/assets/components';
import { TuiButton, TuiDataList, TuiDropdown } from '@taiga-ui/core';

export const HorizontalCardImports: Type<unknown>[] = [
  TuiButton,
  ...TuiDataList,
  ...TuiDropdown,
  IconComponent,
];
