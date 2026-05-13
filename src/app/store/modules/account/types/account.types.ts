import { EnIndustryType } from '../enums/account.enums';

export type TCompanyStatus =
  | 'Approved'
  | 'Blocked'
  | 'Onboarding'
  | 'PendingApproval'
  | 'PreApproved';

export type TIndustryType = keyof typeof EnIndustryType;
