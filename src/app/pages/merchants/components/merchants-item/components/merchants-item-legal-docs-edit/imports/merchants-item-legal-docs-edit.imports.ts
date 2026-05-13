import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { EqualPipe } from '@noda-lib/utils/pipes';

export const MerchantsItemLegalDocsEditImports: Type<unknown>[] = [
  FormTextareaComponent,
  EnumPipe,
  EqualPipe,
  FormInputComponent,
  ReactiveFormsModule,
  ModalComponent,
];
