import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { JsTypePipe } from '@noda-lib/utils/pipes';

export const FormTextareaImports: Type<unknown>[] = [
  MatFormFieldModule,
  JsTypePipe,
  FormsModule,
  MatInputModule,
];
