import { ServiceAction } from '@noda-lib/utils/managers';
import { IMerchantLimits } from '@store/modules/merchants/interfaces/IMerchantLimits';

export type TMerchantItemLimitsActions =
  | ServiceAction<'get-limits', IMerchantLimits>
  | ServiceAction<'save-limits', IMerchantLimits>;
