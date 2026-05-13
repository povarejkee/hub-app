import { TCompanyStatus } from '@store/modules/account/types/account.types';

export class CompanyStatus {
  static isPendingApproval(status: TCompanyStatus): boolean {
    return status === 'PendingApproval';
  }

  static isApproved(status: TCompanyStatus): boolean {
    return status === 'Approved';
  }

  static isBlocked(status: TCompanyStatus): boolean {
    return status === 'Blocked';
  }

  static isOnboarding(status: TCompanyStatus): boolean {
    return status === 'Onboarding';
  }
}
