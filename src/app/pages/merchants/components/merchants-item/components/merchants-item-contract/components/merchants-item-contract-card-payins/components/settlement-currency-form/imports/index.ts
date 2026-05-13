import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { ConditionPipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiButton, TuiDataList, TuiHint } from '@taiga-ui/core';
import { TuiUnmaskHandler } from '@taiga-ui/kit';
import {
  TuiInputModule,
  TuiMultiSelectModule,
  TuiTextfieldControllerModule,
} from '@taiga-ui/legacy';

export const SettlementCurrencyFormImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  IconComponent,
  MaskitoDirective,
  ReactiveFormsModule,
  TuiButton,
  ...TuiHint,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiUnmaskHandler,
  FormAutocompleteComponent,
  MapPipe,
  ...TuiDataList,
  ConditionPipe,
  TuiMultiSelectModule,
];
