import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { UnmaskDirective } from '@core/modules/directives/unmask.directive';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { DependentValidatorsDirective } from '@core/modules/form/directives/dependent-validators.directive';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiSwitch, TuiUnmaskHandler } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextareaModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const BusinessActivitiesComponentImports: Type<unknown>[] = [
  AssetsControlComponent,
  ReactiveFormsModule,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiSwitch,
  MaskitoDirective,
  TuiTextareaModule,
  FormAutocompleteCountryComponent,
  FormAutocompleteComponent,
  UnmaskDirective,
  DependentValidatorsDirective,
  IconComponent,
  TuiUnmaskHandler,
];
