import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';

export const ProfileFormImports: Type<unknown>[] = [
  FormInputComponent,
  FormsModule,
  AsyncPipe,
  LoaderDirective,
];
