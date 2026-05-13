import { EnManagerSelectionStatus } from '../enums/account.enums';
import { TIndustryType } from '../types/account.types';

export interface IAccountSaveMerchant {
  name: string;
  registrationNumber: string;
  location: string;
  sortCode: string;
  routingNumber: string;
  iban: string;
  countrycode: string;
  managerId: string;
  managerSelectionStatus: EnManagerSelectionStatus;
  industryType: TIndustryType;
}
