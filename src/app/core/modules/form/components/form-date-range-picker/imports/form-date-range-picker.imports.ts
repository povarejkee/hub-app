import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatLegacyNativeDateModule as MatNativeDateModule } from '@angular/material/legacy-core';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

export const FormDateRangePickerImports: Type<unknown>[] = [
  IconComponent,
  MatFormFieldModule,
  MatInputModule,
  MatDatepickerModule,
  MatNativeDateModule,
  DefaultValuePipe,
  BooleanPipe,
  FormsModule,
];
