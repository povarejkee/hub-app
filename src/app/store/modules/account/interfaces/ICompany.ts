import { TuiDay } from '@taiga-ui/cdk';

import { TCompanyStatus, TIndustryType } from '../types/account.types';

export interface ICompany {
  companyDetails: Partial<ICompanyDetails>;
  additionalInformation?: IAdditionalCompanyInfo;
}

export interface ICompanyDetails {
  countryCode: string;
  incorporationDate: TuiDay | string;
  industryType: TIndustryType;
  name: string;
  registrationNumber: string;
  status: TCompanyStatus;
  isActive?: boolean;
  managerName?: string;
}

export interface IAdditionalCompanyInfo {
  risk: string;
  salesForceId: string;
  salesForceUrl: string;
}
