import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { BadgeComponent, FileInputComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { ConditionPipe, EqualPipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiSwitch } from '@taiga-ui/kit';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const IndividualInformationFilesImports: Type<unknown>[] = [
  AssetsControlComponent,
  ReactiveFormsModule,
  TuiInputModule,
  TuiTextfieldControllerModule,
  TuiInputDateModule,
  TuiSwitch,
  FormAutocompleteCountryComponent,
  FileInputComponent,
  BadgeComponent,
  ConditionPipe,
  EnumPipe,
  EqualPipe,
  MapPipe,
];
