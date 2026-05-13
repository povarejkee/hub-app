import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CurrencyIconPipe } from '@core/modules/pipes/currency-icon.pipe';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { MapPipe } from '@noda-lib/utils/pipes';
import { TuiUnmaskHandler } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const CardPayinsFixedFeesImports: Type<unknown>[] = [
  AssetsControlComponent,
  IconComponent,
  MaskitoDirective,
  ReactiveFormsModule,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiUnmaskHandler,
  MapPipe,
  CurrencyIconPipe,
];
