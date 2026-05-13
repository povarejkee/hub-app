import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';

export const MerchantsItemLegalDocsAddImports: Type<unknown>[] = [
  FormTextareaComponent,
  FormInputComponent,
  ReactiveFormsModule,
  ModalComponent,
];
