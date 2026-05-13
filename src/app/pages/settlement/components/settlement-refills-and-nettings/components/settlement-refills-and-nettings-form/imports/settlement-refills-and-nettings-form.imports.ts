import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { BackComponent } from '@core/modules/components/components/back/back.component';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete/form-autocomplete.component';
import { FormDateTimePickerComponent } from '@core/modules/form/components/form-date-time-picker/form-date-time-picker.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormSearchComponent } from '@core/modules/form/components/form-search/form-search.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';

export const SettlementRefillsAndNettingsFormImports: Type<unknown>[] = [
  ButtonComponent,
  FormDateTimePickerComponent,
  MatButtonModule,
  FormSelectComponent,
  FormInputComponent,
  AsyncPipe,
  EqualPipe,
  DisabledDirective,
  FormAutocompleteComponent,
  FormSearchComponent,
  FormDisabledDirective,
  ReactiveFormsModule,
  FormsModule,
  BackComponent,
  FormInputNumberComponent,
  ConditionPipe,
];
