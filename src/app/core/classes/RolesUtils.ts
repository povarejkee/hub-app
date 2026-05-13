import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { EnUserRole } from '@store/modules/users/enums/users.enums';

export class RolesUtils {
  public static isAdmin(merchant: IMerchant): boolean {
    return merchant?.role === EnUserRole.Administrator;
  }

  public static isReseller(merchant: IMerchant): boolean {
    return merchant?.role === EnUserRole.Reseller;
  }

  public static isMerchant(merchant: IMerchant): boolean {
    return merchant?.role === EnUserRole.Merchant;
  }

  public static isSale(merchant: IMerchant): boolean {
    return merchant?.role === EnUserRole.Sale;
  }

  public static isRefund(merchant: IMerchant): boolean {
    return merchant?.role === EnUserRole.Refund;
  }

  public static isSupport(merchant: IMerchant): boolean {
    return merchant?.role === EnUserRole.Support;
  }
}
