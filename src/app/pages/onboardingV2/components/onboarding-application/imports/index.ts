import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { LoaderV2Directive } from '@core/modules/directives/loader-v2.directive';
import { NoLeadingSpaceDirective } from '@core/modules/directives/no-leading-space.directive';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { OnboardingApplicationBusinessActivitiesComponent } from '@page/onboardingV2/components/onboarding-application/components/onboarding-application-business-activities/onboarding-application-business-activities.component';
import { OnboardingApplicationCompanyDetailsComponent } from '@page/onboardingV2/components/onboarding-application/components/onboarding-application-company-details/onboarding-application-company-details.component';
import { OnboardingApplicationContactsComponent } from '@page/onboardingV2/components/onboarding-application/components/onboarding-application-contacts/onboarding-application-contacts.component';
import { TuiButton } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';
import { TuiInputModule } from '@taiga-ui/legacy';

export const OnboardingApplicationImports: Type<unknown>[] = [
  AssetsControlComponent,
  DeactivateDirective,
  FormDisabledDirective,
  IconComponent,
  OnboardingApplicationBusinessActivitiesComponent,
  OnboardingApplicationCompanyDetailsComponent,
  OnboardingApplicationContactsComponent,
  ReactiveFormsModule,
  TuiButton,
  TuiButtonLoading,
  TuiInputModule,
  NoLeadingSpaceDirective,
  FormGroupErrorsStrategyPage,
  LoaderV2Directive,
];
