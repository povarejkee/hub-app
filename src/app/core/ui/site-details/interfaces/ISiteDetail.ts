import { IWebsite } from '@core/interfaces/IWebsite';
import { TSiteDetailType } from '@core/ui/site-details/types/site-details.types';

export interface ISiteDetail {
  label: string;
  type: TSiteDetailType;
  value: Exclude<keyof IWebsite, 'onboardingInfo'>;
}
