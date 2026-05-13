import { trimStringValues } from '@noda-lib/utils/handlers';

import { EnManagerSelectionID, EnManagerSelectionStatus } from '../enums/account.enums';
import { IAccountSaveMerchant } from '../interfaces/IAccountSaveMerchant';
import { TIndustryType } from '../types/account.types';

export class AccountSaveMerchant implements IAccountSaveMerchant {
  public name: string;
  public registrationNumber: string;
  public location: string;
  public sortCode: string;
  public routingNumber: string;
  public iban: string;
  public countrycode: string;
  public managerId: string = null;
  public managerSelectionStatus: EnManagerSelectionStatus;
  public industryType: TIndustryType;

  constructor(document: Partial<IAccountSaveMerchant> = {}) {
    const { managerId, ...rest } = document;

    Object.assign(this, trimStringValues(rest));

    switch (managerId) {
      case EnManagerSelectionID['By myself']:
        this.managerSelectionStatus = EnManagerSelectionStatus['By myself'];
        break;

      case EnManagerSelectionID['Dont remember']:
        this.managerSelectionStatus = EnManagerSelectionStatus['Dont remember'];
        break;

      default:
        this.managerId = managerId;
        this.managerSelectionStatus = EnManagerSelectionStatus.Selected;
    }
  }
}
