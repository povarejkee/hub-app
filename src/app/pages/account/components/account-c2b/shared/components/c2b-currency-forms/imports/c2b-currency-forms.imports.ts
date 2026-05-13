import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormMultipleSelectComponent } from '@core/modules/form/components/form-multiple-select/form-multiple-select.component';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';

import { C2BCurrencyFormComponent } from '../../c2b-currency-form/c2b-currency-form.component';

export const C2BCurrencyFormsImports: Type<unknown>[] = [
  EqualPipe,
  ConditionPipe,
  ButtonComponent,
  C2BCurrencyFormComponent,
  FormMultipleSelectComponent,
  FormDisabledDirective,
  ReactiveFormsModule,
];
