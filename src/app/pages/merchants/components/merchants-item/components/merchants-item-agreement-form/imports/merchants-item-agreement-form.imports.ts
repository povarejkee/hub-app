import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormInputNumberComponent } from '@core/modules/form/components/form-input-number/form-input-number.component';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { ShowForRolesDirective } from '@core/ui/roles/directives/show-for-roles.directive';

export const MerchantsItemAgreementFormImports: Type<unknown>[] = [
  ButtonComponent,
  FormInputComponent,
  FormInputNumberComponent,
  FormDisabledDirective,
  AsyncPipe,
  ReactiveFormsModule,
  ShowForRolesDirective,
];
