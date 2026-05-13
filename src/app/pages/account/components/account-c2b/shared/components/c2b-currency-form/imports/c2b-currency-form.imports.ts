import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormCheckboxComponent } from '@core/modules/form/components/form-checkbox/form-checkbox.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormSliderComponent } from '@core/modules/form/components/form-slider/form-slider.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';
import { EqualPipe, NotEqualPipe } from '@noda-lib/utils/pipes';

import { C2BCurrencyFormMessageComponent } from '../../c2b-currency-form-message/c2b-currency-form-message.component';

export const C2BCurrencyFormImports: Type<unknown>[] = [
  FormCheckboxComponent,
  ReactiveFormsModule,
  C2BCurrencyFormMessageComponent,
  FormSliderComponent,
  FormsModule,
  NotEqualPipe,
  DisabledDirective,
  EqualPipe,
  FormInputComponent,
  AsyncPipe,
];
