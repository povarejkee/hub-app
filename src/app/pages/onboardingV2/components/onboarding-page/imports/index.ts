import { Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ActiveStepSyncDirective } from '@core/ui/stepper/directives/active-index.directive';
import { EqualPipe, MapPipe, NotEqualPipe } from '@noda-lib/utils/pipes';
import { TuiConnected, TuiStep, TuiStepperComponent } from '@taiga-ui/kit';

export const OnboardingPageImports: Type<unknown>[] = [
  RouterOutlet,
  TuiStepperComponent,
  TuiStep,
  TuiConnected,
  MapPipe,
  EqualPipe,
  ActiveStepSyncDirective,
  NotEqualPipe,
];
