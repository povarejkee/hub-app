import { EnDocumentsFormStatus } from '@core/modules/documents/enums/documents.shared.enums';
import { TIndustryType } from '@store/modules/account/types/account.types';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { IManager } from '@store/modules/managers/interfaces/IManager';
import {
  EnManagerSelectionStatus,
  EnMerchantStatus,
} from '@store/modules/merchants/enums/merchants.enums';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { TCurrency } from '@store/types/store.types';

export interface IMerchant {
  accountHolder: string;
  agreementStatus: EnDocumentsFormStatus;
  apiKey: string;
  applicationFormStatus: EnDocumentsFormStatus;
  bankAccountSettings: IMerchantBankAccountSettings;
  country: ICountry;
  documentsStatus: EnDocumentsStatus;
  industryType: TIndustryType;
  iban: string;
  id: string;
  isActive: boolean;
  lastActivation: string;
  location: string;
  locationId: number;
  manager: IManager;
  managerSelectionStatus: EnManagerSelectionStatus;
  merchantName: string;
  name: string;
  ndaStatus: EnDocumentsFormStatus;
  referrals: IMerchantReferral[];
  registrationNumber: string;
  role: EnUserRole;
  routingNumber: string;
  signKey: string;
  sortCode: string;
  status: EnMerchantStatus;
  statusChanges: IMerchantStatusChanges;
  testApiKey: string;
  testSignKey: string;
  useCard: boolean;
  userId: string;
  merchantFeatures: number[];
  useNodaAccount: boolean; // todo нужно ли?
}

export interface IMerchantBankAccountSettings {
  status: number; // todo какой enum? EnAccountBankSettingsValue?
  helpRequestedOn: Date;
  settlementAccount: IMerchantSettlementAccount;
}

export interface IMerchantStatusChanges {
  date: Date;
  from: number;
  to: number;
}

export interface IMerchantSettlementAccount {
  currency: TCurrency;
  beneficiaryName: string;
}

export interface IMerchantReferral {
  email: string;
}
