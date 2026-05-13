import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacySlideToggleModule as MatSlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { FormInputComponent } from '@core/modules/form/components/form-input/form-input.component';
import { EqualPipe, FilterPipe } from '@noda-lib/utils/pipes';

export const TableToggleColumnsImports: Type<unknown>[] = [
  MatSlideToggleModule,
  FilterPipe,
  EqualPipe,
  FormInputComponent,
  FormsModule,
  MatButtonModule,
];
