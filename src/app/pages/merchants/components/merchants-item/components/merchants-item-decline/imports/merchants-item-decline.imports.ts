import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';

export const MerchantsItemDeclineImports: Type<unknown>[] = [
  FormTextareaComponent,
  ReactiveFormsModule,
  ModalComponent,
];
