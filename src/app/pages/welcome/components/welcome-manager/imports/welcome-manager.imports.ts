import { Type } from '@angular/core';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { PictureComponent } from '@core/modules/components/components/picture/picture.component';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { ConditionPipe } from '@noda-lib/utils/pipes';

export const WelcomeManagerImports: Type<unknown>[] = [
  IconComponent,
  ConditionPipe,
  BooleanPipe,
  PictureComponent,
];
