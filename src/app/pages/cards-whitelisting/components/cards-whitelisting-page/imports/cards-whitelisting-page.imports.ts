import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { LoaderDirective } from '@core/modules/directives/loader.directive';

export const CardsWhitelistingPageImports: Type<unknown>[] = [
  MatButtonModule,
  MatTooltipModule,
  NgTemplateOutlet,
  LoaderDirective,
  AsyncPipe,
];
