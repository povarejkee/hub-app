import { GetRequest, useGet } from '@noda-lib/utils/http';
import { IOnboarding } from '@store/modules/onboardingV2/interfaces/onboarding.interface';

import { INavFeatures } from './interfaces/nav-sidebar.interface';

export class RootApiHub {
  public menuItems$: GetRequest<INavFeatures> = useGet('@/menu');

  public onboarding$: GetRequest<IOnboarding> = useGet('@/v2/onboarding');
}
