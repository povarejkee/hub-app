import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';

export const MerchantsItemContractConfirmModalImports: Type<unknown>[] = [
  ButtonComponent,
  FormTextareaComponent,
  FormsModule,
  IconComponent,
  MatButtonModule,
];
