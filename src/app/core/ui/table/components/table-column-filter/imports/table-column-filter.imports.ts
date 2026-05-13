import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormDateRangePickerComponent } from '@core/modules/form/components/form-date-range-picker/form-date-range-picker.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

export const TableColumnFilterImports: Type<unknown>[] = [
  FormDateRangePickerComponent,
  ReactiveFormsModule,
  FormSelectComponent,
  FormsModule,
  DefaultValuePipe,
  FormInputNumberComponent,
  FormInputComponent,
];
