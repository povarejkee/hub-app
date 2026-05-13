import { Type } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoaderV2Directive } from '@core/modules/directives/loader-v2.directive';
import { IconComponent } from '@noda-lib/assets/components';
import { TuiButton } from '@taiga-ui/core';

import { FinalReviewDetailsComponent } from '../components/final-review-details/final-review-details.component';

export const OnboardingControlImports: Type<unknown>[] = [
  IconComponent,
  LoaderV2Directive,
  TuiButton,
  FinalReviewDetailsComponent,
  RouterLink,
];
