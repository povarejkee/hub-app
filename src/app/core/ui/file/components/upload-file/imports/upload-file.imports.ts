import { NgClass } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { SpinnerComponent } from '@core/modules/components/components/spinner/spinner.component';
import { DownloadDirective } from '@core/ui/download/directives/download.directive';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';

export const UploadFileImports: Type<unknown>[] = [
  SpinnerComponent,
  IconComponent,
  EqualPipe,
  ConditionPipe,
  DownloadDirective,
  NgClass,
  MatTooltipModule,
  MatButtonModule,
];
