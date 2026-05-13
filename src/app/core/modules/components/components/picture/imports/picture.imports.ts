import { Type } from '@angular/core';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { AssetsImgUrlPipe } from '@core/modules/pipes/assets-img-url.pipe';
import { DownloadDirective } from '@core/ui/download/directives/download.directive';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';

export const PictureImports: Type<unknown>[] = [
  EqualPipe,
  ConditionPipe,
  AssetsImgUrlPipe,
  DownloadDirective,
  MatTooltipModule,
];
