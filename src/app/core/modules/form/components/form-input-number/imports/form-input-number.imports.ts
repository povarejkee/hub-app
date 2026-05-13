import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import {
  ConditionPipe,
  CurrencySymbolPipe,
  DefinedPipe,
  NumberTransformPipe,
} from '@noda-lib/utils/pipes';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';

export const FormInputNumberImports: Type<unknown>[] = [
  MatFormFieldModule,
  CurrencySymbolPipe,
  NumberTransformPipe,
  DefinedPipe,
  FormsModule,
  MatInputModule,
  BooleanPipe,
  NgxMaskPipe,
  NgxMaskDirective,
  IconComponent,
  ConditionPipe,
];
