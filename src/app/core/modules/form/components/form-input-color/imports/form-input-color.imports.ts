import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';

export const FormInputColorImports: Type<unknown>[] = [
  MatButtonModule,
  MatTooltipModule,
  FormsModule,
  IconComponent,
];
