import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { ModalComponent } from '@core/modules/components/components/modal/modal.component';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { ConditionPipe } from '@noda-lib/utils/pipes';

import { CommentsItemComponent } from '../../comments-item/comments-item.component';

export const CommentsModalImports: Type<unknown>[] = [
  SpinnerComponent,
  CommentsItemComponent,
  MatButtonModule,
  BooleanPipe,
  AsyncPipe,
  ButtonComponent,
  FormTextareaComponent,
  ReactiveFormsModule,
  ModalComponent,
  ConditionPipe,
];
