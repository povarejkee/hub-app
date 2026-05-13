import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyNativeDateModule as MatNativeDateModule } from '@angular/material/legacy-core';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { JsTypePipe } from '@noda-lib/utils/pipes';

import { FormTimepickerComponent } from '../../form-timepicker/form-timepicker.component';

export const FormDateTimePickerImports: Type<unknown>[] = [
  MatInputModule,
  MatButtonModule,
  MatTooltipModule,
  MatFormFieldModule,
  IconComponent,
  JsTypePipe,
  FormsModule,
  FormTimepickerComponent,
  MatDatepickerModule,
  MatNativeDateModule,
  BooleanPipe,
];
