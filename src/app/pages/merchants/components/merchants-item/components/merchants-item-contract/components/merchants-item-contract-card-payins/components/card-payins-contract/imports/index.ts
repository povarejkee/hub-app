import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { FormDatePickerComponent } from '@core/modules/form/components/form-date-picker-v2/form-date-picker.component';
import { MaskitoDirective } from '@maskito/angular';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const CardPayinsContractImports: Type<unknown>[] = [
  AssetsControlComponent,
  FormAutocompleteComponent,
  FormDatePickerComponent,
  ReactiveFormsModule,
  TuiInputDateModule,
  TuiTextfieldControllerModule,
  TuiInputModule,
  MaskitoDirective,
];
