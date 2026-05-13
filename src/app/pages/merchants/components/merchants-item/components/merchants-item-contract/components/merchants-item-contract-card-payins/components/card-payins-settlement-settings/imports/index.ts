import { Provider, Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { FormMultipleSelectComponent } from '@core/modules/form/components/form-multiple-select-v2/form-multiple-select.component';
import { CurrencyIconPipe } from '@core/modules/pipes/currency-icon.pipe';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { MapPipe, NotDefinedPipe } from '@noda-lib/utils/pipes';
import { TuiHint, tuiHintOptionsProvider, TuiIcon } from '@taiga-ui/core';
import { TuiTooltip, TuiUnmaskHandler } from '@taiga-ui/kit';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

import { SettlementCurrenciesComponent } from '../../settlement-currencies/settlement-currencies.component';

export const CardPayinsSettlementSettingsImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormAutocompleteComponent,
  FormMultipleSelectComponent,
  IconComponent,
  MapPipe,
  ReactiveFormsModule,
  TuiIcon,
  TuiInputDateModule,
  TuiTextfieldControllerModule,
  TuiInputModule,
  TuiTooltip,
  NotDefinedPipe,
  ...TuiHint,
  MaskitoDirective,
  TuiUnmaskHandler,
  SettlementCurrenciesComponent,
  CurrencyIconPipe,
];

export const CardPayinsSettlementSettingsProviders: Provider[] = [
  tuiHintOptionsProvider({
    icon: '@tui.info',
  }),
];
