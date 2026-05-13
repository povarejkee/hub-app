import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormSelectComponent } from '@core/modules/form/components/form-select/form-select.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';
import { EqualPipe } from '@noda-lib/utils/pipes';

export const ReconciliationItemDataToMatchImports: Type<unknown>[] = [
  FormTextareaComponent,
  DisabledDirective,
  FormInputComponent,
  AsyncPipe,
  FormSelectComponent,
  ReactiveFormsModule,
  NgTemplateOutlet,
  EqualPipe,
];
