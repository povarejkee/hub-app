import { Type } from '@angular/core';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe, EqualPipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiDataList, TuiDropdown } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';
import { HorizontalCardComponent } from '@core/ui/horizontal-card/horizontal-card.component';

export const OnboardingControlListItemImports: Type<unknown>[] = [
  BadgeComponent,
  DefaultValuePipe,
  EqualPipe,
  HorizontalCardComponent,
  IconComponent,
  MapPipe,
  TuiButton,
  TuiButtonLoading,
  ...TuiDataList,
  ...TuiDropdown,
];
