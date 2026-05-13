import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormDateTimePickerComponent } from '@core/modules/form/components/form-date-time-picker/form-date-time-picker.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';

import { MerchantsItemContractFeesComponent } from '../../merchants-item-contract-fees/merchants-item-contract-fees.component';

export const MerchantsItemContractPayoutsImports: Type<unknown>[] = [
  FormTextareaComponent,
  MerchantsItemContractFeesComponent,
  FormInputComponent,
  FormDateTimePickerComponent,
  FormSelectComponent,
  AsyncPipe,
  ReactiveFormsModule,
];
