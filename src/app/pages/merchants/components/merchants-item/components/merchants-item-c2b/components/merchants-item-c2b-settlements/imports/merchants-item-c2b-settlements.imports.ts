import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormRadioComponent } from '@core/modules/form/components/form-radio/form-radio.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { FormDisabledDirective } from '@core/modules/form/directives/form-disabled.directive';
import { EqualPipe } from '@noda-lib/utils/pipes';

export const MerchantsItemC2BSettlementsImports: Type<unknown>[] = [
  ButtonComponent,
  EqualPipe,
  FormsModule,
  FormInputComponent,
  AsyncPipe,
  FormSelectComponent,
  FormRadioComponent,
  FormDisabledDirective,
  ReactiveFormsModule,
];
