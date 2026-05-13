import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { DependentValidatorsDirective } from '@core/modules/form/directives/dependent-validators.directive';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiSwitch } from '@taiga-ui/kit';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const OnboardingApplicationCompanyDetailsImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormAutocompleteComponent,
  FormAutocompleteCountryComponent,
  ReactiveFormsModule,
  TuiInputDateModule,
  TuiInputModule,
  TuiSwitch,
  TuiTextfieldControllerModule,
  DependentValidatorsDirective,
];
