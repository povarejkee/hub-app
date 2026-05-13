import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { EqualPipe } from '@noda-lib/utils/pipes';

export const MerchantsItemC2BBankStatementEditImports: Type<unknown>[] = [
  FormTextareaComponent,
  EnumPipe,
  EqualPipe,
  ReactiveFormsModule,
  ModalComponent,
];
