import { Injectable } from '@angular/core';
import { ExtendsFactory, SignalState, State } from '@noda-lib/utils/managers';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { OnboardingV2ViewFlags } from '@page/onboardingV2/states/onboarding.view.flags';

@Injectable()
export class OnBoardingV2ViewService extends ExtendsFactory(
  SignalState({ flags: OnboardingV2ViewFlags }),
  State({ db: OnboardingV2DB }),
) {}
