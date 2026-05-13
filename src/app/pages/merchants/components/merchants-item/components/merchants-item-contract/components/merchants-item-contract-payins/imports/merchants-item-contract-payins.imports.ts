import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormDateTimePickerComponent } from '@core/modules/form/components/form-date-time-picker/form-date-time-picker.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';

import { MerchantsItemContractBankAccountComponent } from '../../merchants-item-contract-bank-account/merchants-item-contract-bank-account.component';
import { MerchantsItemContractFeesComponent } from '../../merchants-item-contract-fees/merchants-item-contract-fees.component';
import { MerchantsItemContractFeesDataComponent } from '../../merchants-item-contract-fees-data/merchants-item-contract-fees-data.component';
import { MerchantsItemContractRefillNettingComponent } from '../../merchants-item-contract-refill-netting/merchants-item-contract-refill-netting.component';

export const MerchantsItemContractPayinsImports: Type<unknown>[] = [
  FormTextareaComponent,
  MerchantsItemContractFeesComponent,
  MerchantsItemContractFeesDataComponent,
  IconComponent,
  FormInputNumberComponent,
  FormInputComponent,
  FormSelectComponent,
  MerchantsItemContractBankAccountComponent,
  FormDateTimePickerComponent,
  ReactiveFormsModule,
  MerchantsItemContractRefillNettingComponent,
];
