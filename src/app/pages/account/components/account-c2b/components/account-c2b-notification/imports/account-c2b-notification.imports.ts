import { Type } from '@angular/core';
import { StatusCircleComponent } from '@core/modules/components/components/status-circle/status-circle.component';
import { SanitizerPipe } from '@noda-lib/utils/pipes';

export const AccountC2BNotificationImports: Type<unknown>[] = [
  SanitizerPipe,
  StatusCircleComponent,
];
