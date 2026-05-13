import { RequestMeta } from '@noda-lib/utils/stores';

import { IOnboarding } from './interfaces/onboarding.interface';

export class OnboardingStore {
  public onboarding: RequestMeta<IOnboarding> = new RequestMeta('@/v2/onboarding');
}
