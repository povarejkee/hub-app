import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiHint } from '@taiga-ui/core';
import { TuiCheckbox } from '@taiga-ui/kit';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const IndividualInformationDetailsImports: Type<unknown>[] = [
  AssetsControlComponent,
  ReactiveFormsModule,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiInputDateModule,
  FormAutocompleteCountryComponent,
  TuiCheckbox,
  ...TuiHint,
  IconComponent,
];
