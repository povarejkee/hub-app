import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';

export const MerchantsItemContractFeesDataImports: Type<unknown>[] = [
  FormInputNumberComponent,
  IconComponent,
  FormSelectComponent,
  ReactiveFormsModule,
];
