import { Provider } from '@angular/core';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnBoardingV2ViewService } from '@page/onboardingV2/services/onboarding.view.service';

export const OnboardingPageProviders: Provider[] = [
  OnBoardingV2DataService,
  OnBoardingV2ViewService,
];
