import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { PopupDirective } from '@core/ui/popup/directives/popup.directive';

export const FormTimepickerImports: Type<unknown>[] = [
  IconComponent,
  FormsModule,
  PopupDirective,
  MatButtonModule,
  MatTooltipModule,
  MatInputModule,
];
