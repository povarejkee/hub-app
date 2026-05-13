import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatLegacyRadioModule as MatRadioModule } from '@angular/material/legacy-radio';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EqualPipe, SanitizerPipe } from '@noda-lib/utils/pipes';

export const FormRadioImports: Type<unknown>[] = [
  BooleanPipe,
  SanitizerPipe,
  MatRadioModule,
  EqualPipe,
  NgClass,
  FormsModule,
  NgTemplateOutlet,
  ReactiveFormsModule,
];
