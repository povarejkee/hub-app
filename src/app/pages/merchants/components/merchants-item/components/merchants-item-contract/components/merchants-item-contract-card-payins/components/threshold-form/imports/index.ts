import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CurrencyIconPipe } from '@core/modules/pipes/currency-icon.pipe';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { ConditionPipe, MapPipe } from '@noda-lib/utils/pipes';
import { SchemeSubformComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/scheme-subform/scheme-subform.component';
import { TuiButton, TuiNotification } from '@taiga-ui/core';
import { TuiUnmaskHandler } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const ThresholdFormImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  IconComponent,
  MaskitoDirective,
  ReactiveFormsModule,
  SchemeSubformComponent,
  TuiButton,
  TuiInputModule,
  TuiNotification,
  TuiTextfieldControllerModule,
  TuiUnmaskHandler,
  MapPipe,
  CurrencyIconPipe,
  ConditionPipe,
];
