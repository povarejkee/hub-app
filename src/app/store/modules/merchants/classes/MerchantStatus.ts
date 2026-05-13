import { EnMerchantStatus } from '@store/modules/merchants/enums/merchants.enums';

export class MerchantStatus {
  static isPendingApproval(status: EnMerchantStatus): boolean {
    return EnMerchantStatus['Pending approval'] === status;
  }

  static isApproved(status: EnMerchantStatus): boolean {
    return EnMerchantStatus.Approved === status;
  }

  static isBlocked(status: EnMerchantStatus): boolean {
    return EnMerchantStatus.Blocked === status;
  }

  static isOnboarding(status: EnMerchantStatus): boolean {
    return EnMerchantStatus.Onboarding === status;
  }
}
