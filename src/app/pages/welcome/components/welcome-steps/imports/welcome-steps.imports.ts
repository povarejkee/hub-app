import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';

import { WelcomeStepComponent } from '../../welcome-step/welcome-step.component';

export const WelcomeStepsImports: Type<unknown>[] = [EnumPipe, WelcomeStepComponent];
