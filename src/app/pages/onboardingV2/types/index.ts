import { RequestError, ServiceAction, TErrorEvent } from '@noda-lib/utils/managers';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import {
  IOnboarding,
  IOnboardingApplication,
  IOnboardingControlList,
  IOnboardingFinalReview,
  IOnboardingSignResponse,
  IOnboardingWebsite,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import {
  TControlRoles,
  TOnboardingControl,
  TRequestedDocuments,
} from '@store/modules/onboardingV2/types';

export type TOnboardingV2Actions =
  | ServiceAction<'add-website' | 'delete-website', IOnboardingWebsite>
  | ServiceAction<'complete-website-step', IOnboarding>
  | ServiceAction<'create-control' | 'delete-control' | 'update-control', IOnboardingControlList>
  | ServiceAction<'get-application' | 'update-application', IOnboardingApplication>
  | ServiceAction<'get-control-list', TOnboardingControl[]>
  | ServiceAction<'get-final-review', IOnboardingFinalReview>
  | ServiceAction<'sign-application', IOnboardingSignResponse>;

export type TOnboardingV2ActionsError = RequestError<
  TErrorEvent<TOnboardingV2Actions['type']>,
  any
>;

export type TControlFormValue = Pick<TOnboardingControl, 'details' | 'roles' | 'type'>;
// HS-4174: будет раскоменчено
// export type TControlFormValue = Pick<
//   TOnboardingControl,
//   'details' | 'documents' | 'roles' | 'type'
// >;

export type TControlFormRawRoles = {
  ownershipPercentage: TControlRoles['ownershipPercentage'];
  roleCheckboxes: Omit<TControlRoles, 'ownershipPercentage'>;
};

export type TControlFormRawValue = Omit<TControlFormValue, 'roles'> & {
  roles: TControlFormRawRoles;
};

export type TControlListItem = {
  icon: string;
  id: string;
  isCompletionRequired: boolean;
  name: string;
  roles: TControlRoles;
};

export type TControlAsyncValidationProperties =
  typeof OnboardingV2DB.control.asyncValidationProperties;

export type TApplicationAsyncValidationProperties =
  typeof OnboardingV2DB.application.asyncValidationProperties;

export type TDocumentConditions = {
  proofOfIdentity: Extract<
    TRequestedDocuments,
    'DirectorOrAuthSignProofOfIdentity' | 'UboProofOfIdentity'
  >[];
  proofOfResidence: Extract<
    TRequestedDocuments,
    'DirectorOrAuthSignProofOfResidence' | 'UboProofOfResidence'
  >[];
  sourceOfWealth: Extract<TRequestedDocuments, 'UboSourceOfWealth'>[];
};

export type TOnboardingStatus =
  | 'ActionNeeded'
  | 'Completed'
  | 'InProgress'
  | 'InReview'
  | 'Rejected'
  | 'Requested';

export type TOnboardingStepName = 'Application' | 'Control' | 'FinalReview' | 'Websites';

export type TOnboardingStepStatus = 'Completed' | 'Draft' | 'NotStarted';

export type TOnboardingStepInfo = {
  isCompletionRequired: boolean;
  name: TOnboardingStepName;
  status: TOnboardingStepStatus;
};

export type TControlEntityNotification = {
  hasNoPersonDirectorControlEntity: string;
  hasNoPersonTypeControlEntity: string;
  hasNoPersonUboControlEntity: string;
};
