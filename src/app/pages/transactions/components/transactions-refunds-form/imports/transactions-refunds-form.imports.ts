import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

export const TransactionsRefundsFormImports: Type<unknown>[] = [
  ButtonComponent,
  FormInputComponent,
  FormInputNumberComponent,
  ReactiveFormsModule,
  DeactivateDirective,
  MatButtonModule,
];
