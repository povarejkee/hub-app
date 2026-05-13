import { TForm } from '@core/modules/form/types/form.types';
import { TBusinessType } from '@core/types/business.types';
import { TUploadFile } from '@noda-lib/assets/components';
import { EnStepName, EnStepStatus } from '@page/onboardingV2/enums/onboarding.enum';
import { TIndustryType } from '@store/modules/account/types/account.types';
import { TuiDay } from '@taiga-ui/cdk';

export type TContactInformation = {
  contactName: string;
  email: string;
  personalEmail: string;
  phoneDetails: {
    countryCode: string;
    phoneNumber: string;
  };
  telegram: string;
};

export type TCompanyDetails = {
  countryOfIncorporation: string;
  fullPhysicalAddress: string;
  fullRegisteredBusinessAddress: string;
  incorporationDate: TuiDay | string;
  legalName: string;
  registrationNumber: string;
  typeOfBusiness: TBusinessType;
  physicalAddressIsTheSameAsRegisteredAddress?: boolean;
};

export type TIndividualDocuments = {
  directorOrAuthSignProofOfIdentity: TControlDocument[];
  directorOrAuthSignProofOfResidence: TControlDocument[];
  uboProofOfIdentity: TControlDocument[];
  uboProofOfResidence: TControlDocument[];
  uboSourceOfWealth?: TControlDocument[];
};

export type TRequestedDocuments = Capitalize<keyof TIndividualDocuments>;

export type TIndividualDocumentsFlags = {
  [K in keyof TIndividualDocuments as `is${Capitalize<K>}Removed`]: boolean;
};

export type TControlDocument = TUploadFile & {
  status: string;
  uploadedAt: string;
};

export type TControlType = 'Company' | 'Person';

export type TOnboardingControl = {
  details: TControlEntityDetails;
  roles: TControlRoles;
  type: TControlType;
  // HS-4174: будет раскоменчено
  // documents?: TIndividualDocuments;
  id?: string;
  isCompletionRequired?: boolean;
};

export type TControlCompanyDetails = {
  countryOfIncorporation: string;
  dateOfIncorporation: TuiDay | string;
  fullRegisteredBusinessAddress: string;
  legalName: string;
  registrationNumber: string;
};

export type TControlRoles = Partial<{
  isAuthorizedSignatoryRole: boolean;
  isDirectorRole: boolean;
  isShareholderRole: boolean;
  isUboRole: boolean;
  ownershipPercentage: number;
}>;

// HS-4174: будет раскоменчено
// export type TRequestedDocumentsList = {
//   documents: TRequestedDocuments[];
// };
export type TApplicationBusinessActivities = {
  averageTransactionValue: number;
  businessModel: string;
  expectedMonthlyTurnover: number;
  highestTransaction: number;
  industryRequiresRegulatoryLicensing: boolean;
  industryType: TIndustryType;
  licenseNumber: string;
  licensingCountry: string;
  previousYearActualTurnover: number;
};

export type TControlEntityDetails = TControlCompanyDetails | TControlPersonDetails;

export type TControlPersonDetails = {
  citizenshipCountry: string;
  dateOfBirth: TuiDay | string;
  fullName: string;
  fullResidentialAddress: string;
  isPoliticallyExposedPerson: boolean;
};

export type TFinalReviewBusinessOwner = Pick<TOnboardingControl, 'details' | 'roles' | 'type'>;

export type TApplicationContactInformationForm = TForm<TContactInformation>;
export type TApplicationCompanyDetailsForm = TForm<TCompanyDetails>;
export type TApplicationBusinessActivitiesForm = TForm<TApplicationBusinessActivities>;

export type TStep = {
  isCompletionRequired: boolean;
  name: EnStepName;
  status: EnStepStatus;
};

export type TStepWithDisabled = TStep & { disabled: boolean };
