import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';

export const TrustedPaymentsFormImports: Type<unknown>[] = [
  ButtonComponent,
  MatButtonModule,
  FormInputNumberComponent,
  IconComponent,
  FormSelectComponent,
  ReactiveFormsModule,
];
