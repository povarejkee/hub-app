import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { LoaderDirective } from '@core/modules/directives/loader.directive';

import { WelcomeHeaderComponent } from '../../welcome-header/welcome-header.component';
import { WelcomeManagerComponent } from '../../welcome-manager/welcome-manager.component';
import { WelcomeStepsComponent } from '../../welcome-steps/welcome-steps.component';

export const WelcomePageImports: Type<unknown>[] = [
  AsyncPipe,
  WelcomeManagerComponent,
  WelcomeStepsComponent,
  WelcomeHeaderComponent,
  LoaderDirective,
];
