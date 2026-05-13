import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CurrencyIconPipe } from '@core/modules/pipes/currency-icon.pipe';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { ConditionPipe, EqualPipe, MapPipe } from '@noda-lib/utils/pipes';
import { CardTypeChipComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/payment-method-chip/card-type-chip.component';
import { TuiButton, TuiDataList, TuiDropdown, TuiHint } from '@taiga-ui/core';
import { TuiUnmaskHandler } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const SchemeSubformImports: Type<unknown>[] = [
  AssetsControlComponent,
  CardTypeChipComponent,
  ConditionPipe,
  EqualPipe,
  IconComponent,
  MaskitoDirective,
  NgTemplateOutlet,
  ReactiveFormsModule,
  TuiButton,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiUnmaskHandler,
  ...TuiDataList,
  ...TuiDropdown,
  MapPipe,
  CurrencyIconPipe,
  ...TuiHint,
];
