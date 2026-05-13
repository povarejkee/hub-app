import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';

export const MerchantsItemContractRefillNettingImports: Type<unknown>[] = [
  FormInputNumberComponent,
  IconComponent,
  ReactiveFormsModule,
];
