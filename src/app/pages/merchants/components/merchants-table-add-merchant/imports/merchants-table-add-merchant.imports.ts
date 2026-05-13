import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';

export const MerchantsTableAddMerchantImports: Type<unknown>[] = [
  ButtonComponent,
  FormSelectComponent,
  FormInputComponent,
  AsyncPipe,
  ReactiveFormsModule,
  IconComponent,
  MatButtonModule,
];
