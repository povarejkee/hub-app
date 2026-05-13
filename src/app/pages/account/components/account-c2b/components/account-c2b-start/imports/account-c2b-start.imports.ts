import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormRadioComponent } from '@core/modules/form/components/form-radio/form-radio.component';

export const AccountC2BStartImports: Type<unknown>[] = [
  ButtonComponent,
  FormRadioComponent,
  ReactiveFormsModule,
  FormsModule,
  MatTooltipModule,
];
