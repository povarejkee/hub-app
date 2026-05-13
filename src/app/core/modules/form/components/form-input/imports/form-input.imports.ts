import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { FlagComponent } from '@core/modules/components/components/flag/flag.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { MaskitoDirective } from '@maskito/angular';
import {
  CurrencySymbolPipe,
  DefaultValuePipe,
  EqualPipe,
  JsTypePipe,
  NumberTransformPipe,
} from '@noda-lib/utils/pipes';
import { NgxMaskDirective } from 'ngx-mask';

import { EncryptPipe } from '../../../pipes/encrypt.pipe';

export const FormInputImports: Type<unknown>[] = [
  MatFormFieldModule,
  MatTooltipModule,
  IconComponent,
  CurrencySymbolPipe,
  FlagComponent,
  NumberTransformPipe,
  JsTypePipe,
  SpinnerComponent,
  EqualPipe,
  DefaultValuePipe,
  EncryptPipe,
  FormsModule,
  NgxMaskDirective,
  MaskitoDirective,
  MatInputModule,
  BooleanPipe,
  MatButtonModule,
];
