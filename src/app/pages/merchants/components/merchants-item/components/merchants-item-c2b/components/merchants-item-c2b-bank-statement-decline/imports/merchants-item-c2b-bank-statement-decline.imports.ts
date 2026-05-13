import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';

export const MerchantsItemC2BBankStatementDeclineImports: Type<unknown>[] = [
  DisabledDirective,
  FormTextareaComponent,
  ReactiveFormsModule,
  ModalComponent,
  FormInputComponent,
];
