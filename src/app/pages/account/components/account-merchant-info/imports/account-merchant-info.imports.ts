import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';

export const AccountMerchantInfoImports: Type<unknown>[] = [
  FormsModule,
  FormInputComponent,
  BooleanPipe,
];
