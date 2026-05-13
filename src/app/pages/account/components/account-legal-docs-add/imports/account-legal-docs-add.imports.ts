import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { FormTextareaComponent } from '@core/modules/form/components/form-textarea/form-textarea.component';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';

export const AccountLegalDocsAddImports: Type<unknown>[] = [
  ButtonComponent,
  FormTextareaComponent,
  UploadFileComponent,
  MatButtonModule,
  FormInputComponent,
  ReactiveFormsModule,
  IconComponent,
];
