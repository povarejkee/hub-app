import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';

export const MyMerchantsInviteImports: Type<unknown>[] = [
  ButtonComponent,
  FormInputComponent,
  AsyncPipe,
  FormInputComponent,
  ReactiveFormsModule,
  FormsModule,
  IconComponent,
];
