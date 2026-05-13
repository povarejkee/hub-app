import { Provider, Type } from '@angular/core';
import { HorizontalCardComponent } from '@core/ui/horizontal-card/horizontal-card.component';
import { MaskitoPipe } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { CurrencySymbolPipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiDataList, TuiDropdown } from '@taiga-ui/core';

export const ThresholdCardImports: Type<unknown>[] = [
  IconComponent,
  MapPipe,
  MaskitoPipe,
  TuiButton,
  ...TuiDataList,
  ...TuiDropdown,
  HorizontalCardComponent,
  CurrencySymbolPipe,
];

export const ThresholdCardProviders: Provider[] = [
  CurrencySymbolPipe,
];
