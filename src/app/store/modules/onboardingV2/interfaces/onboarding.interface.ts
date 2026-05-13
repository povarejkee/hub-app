import { IWebsite } from '@core/interfaces/IWebsite';
import { EnOnboardingStatus } from '@page/onboardingV2/enums/onboarding.enum';
import {
  TApplicationBusinessActivities,
  TCompanyDetails,
  TContactInformation,
  TFinalReviewBusinessOwner,
  TOnboardingControl,
  TStep,
} from '@store/modules/onboardingV2/types';

export interface IOnboarding {
  comment: string;
  status: EnOnboardingStatus;
  steps: TStep[];
}

export interface IOnboardingComplete {
  onboardingInfo: IOnboarding;
}

export interface IOnboardingApplication {
  businessActivities: TApplicationBusinessActivities;
  companyDetails: TCompanyDetails;
  contactInformation: TContactInformation;
  isDraft?: boolean;
  onboardingInfo?: IOnboarding;
}

export interface IOnboardingControlList {
  directorsAndBusinessOwners: TOnboardingControl[];
  onboardingInfo?: IOnboarding;
}

export interface IOnboardingWebsite extends IWebsite {
  onboardingInfo: IOnboarding;
}

export interface IOnboardingFinalReview {
  businessActivities: Omit<TApplicationBusinessActivities, 'industryRequiresRegulatoryLicensing'>;
  companyDetails: Omit<TCompanyDetails, 'physicalAddressIsTheSameAsRegisteredAddress'>;
  contactInformation: TContactInformation;
  directorsAndBusinessOwners: TFinalReviewBusinessOwner[];
  websites: string[];
}

export interface IOnboardingSignResponse {
  onboardingInfo: IOnboarding;
  url: string;
}
