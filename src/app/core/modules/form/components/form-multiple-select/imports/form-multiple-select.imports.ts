import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacySelectModule as MatSelectModule } from '@angular/material/legacy-select';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { CurrencySymbolPipe, EqualPipe } from '@noda-lib/utils/pipes';

export const FormMultipleSelectImports: Type<unknown>[] = [
  MatFormFieldModule,
  SpinnerComponent,
  EqualPipe,
  CurrencySymbolPipe,
  MatSelectModule,
  FormsModule,
  BooleanPipe,
  NgTemplateOutlet,
];
