import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

import { EnMerchantStatus } from '../enums/merchants.enums';

export function isBlockedMerchant(merchant: IMerchant): boolean {
  return merchant?.status === EnMerchantStatus.Blocked;
}
