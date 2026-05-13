import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacySlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { DisabledDirective } from '@core/modules/form/directives/disabled.directive';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

import { TrustedPaymentsFormComponent } from '../../trusted-payments-form/trusted-payments-form.component';

export const TrustedPaymentsPageImports: Type<unknown>[] = [
  TrustedPaymentsFormComponent,
  DisabledDirective,
  DeactivateDirective,
  MatLegacySlideToggleModule,
  ReactiveFormsModule,
  AsyncPipe,
  LoaderDirective,
];
