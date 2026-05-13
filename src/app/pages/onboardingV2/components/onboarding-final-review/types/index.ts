import { IOnboardingFinalReview } from '@store/modules/onboardingV2/interfaces/onboarding.interface';

import {
  TControlCompanyDetails,
  TControlPersonDetails,
  TControlRoles,
} from '@store/modules/onboardingV2/types';
import { TuiAppearanceOptions } from '@taiga-ui/core';

export type TFinalReviewSection = {
  sectionId: keyof IOnboardingFinalReview | 'formControls';
  title: string;
  controls?: TControl[];
  tableRows?: TableRow[];
};

export type TableRow = {
  name: string;
  rowId: keyof TFlattenedOnboardingFinalReviewTransformed;
  hasCurrency?: boolean;
  hasDate?: boolean;
  includesCountry?: boolean;
};

export type TControl = {
  controlDescription: string;
  controlName: string;
};

export type TFlattenedOnboardingFinalReview = IOnboardingFinalReview['businessActivities'] &
  IOnboardingFinalReview['companyDetails'] &
  IOnboardingFinalReview['contactInformation'] &
  IOnboardingFinalReview['directorsAndBusinessOwners'][number];

export type TFlattenedOnboardingFinalReviewTransformed = Omit<
  TFlattenedOnboardingFinalReview,
  'details' | 'roles'
> &
  TControlCompanyDetails &
  TControlPersonDetails &
  TControlRoles;

export type TNotification = {
  appearance: TuiAppearanceOptions;
  description: string;
  icon: string;
  title: string;
};

export type TNotificationKey =
  | 'actionNeeded'
  | 'incompleteWarning'
  | 'inReview'
  | 'notAllowedToSign';

export type TNotifications = Record<TNotificationKey, TNotification>;
