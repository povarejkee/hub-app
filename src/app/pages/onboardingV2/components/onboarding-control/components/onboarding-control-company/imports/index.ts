import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NoLeadingSpaceDirective } from '@core/modules/directives/no-leading-space.directive';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { FormCheckboxGroupComponent } from '@core/modules/form/components/form-checkbox-group/form-checkbox-group.component';
import { MaskitoDirective } from '@maskito/angular';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { EqualPipe } from '@noda-lib/utils/pipes';
import { TuiButton } from '@taiga-ui/core';
import { TuiButtonLoading, TuiSwitch } from '@taiga-ui/kit';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const OnboardingControlCompanyImports: Type<unknown>[] = [
  AssetsControlComponent,
  EqualPipe,
  FormAutocompleteCountryComponent,
  FormCheckboxGroupComponent,
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  IconComponent,
  MaskitoDirective,
  NoLeadingSpaceDirective,
  ReactiveFormsModule,
  TuiButton,
  TuiButtonLoading,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiInputDateModule,
  TuiSwitch,
];
