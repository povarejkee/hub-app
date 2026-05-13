import { DatePipe, NgClass } from '@angular/common';
import { Type } from '@angular/core';
import { PictureComponent } from '@core/modules/components/components/picture/picture.component';

import { TimelineSectionStepComponent } from '../../timeline-section-step/timeline-section-step.component';

export const TimelineSectionImports: Type<unknown>[] = [
  PictureComponent,
  TimelineSectionStepComponent,
  NgClass,
  DatePipe,
];
