import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import { IAccountBank } from '@store/modules/account/interfaces/IAccountBankSettings';
import { EnSettlementFrequency } from '@store/modules/contract/enums/contract.enums';
import { IThreshold } from '@store/modules/contract/interfaces/IThreshold';
import { TCurrency } from '@store/types/store.types';

export interface IContract {
  generalMerchantData: IGeneralMerchantData;
  payinsContractData: IPayinsContractData;
  payoutsContractData: IPayoutsContractData;
  primaryCurrency?: TCurrency;
  comment?: string; // только при сохранении контракта
  c2BAccountData?: IC2BAccountData;
  feesData: IFeesData;
  refillContractData: IFeePercentage;
  nettingContractData: IFeePercentage;
}

export interface IC2BAccountData {
  accountStatus: EnAccountBankSettingsValue;
  account?: IAccountBank;
}

export interface IGeneralMerchantData {
  fullRegisteredBusinessAddress: string;
  reseller: string;
}

export interface IPayinsContractData {
  contractNumber: string;
  startDate: Date;
  settlementFrequency: EnSettlementFrequency;
  minimumSettlementAmount: number;
  minimalCommissionFeeAmount: number;
  bankSettlementFee: number;
  cryptoSettlementFee: number;
  billingEmailAddresses: string[];
  feeThresholds: IThreshold[];
  comment: string;
}

export interface IPayoutsContractData {
  contractNumber: string;
  startDate: Date;
  integrationType: string;
  billingEmailAddresses: string[];
  feeThresholds: IThreshold[];
  comment: string;
}

export interface IFeesData {
  integrationType: string;
  minimumMonthlyFee: number;
  gatewayFee: number;
  feeExemptionPeriod: number;
}

export interface IFeePercentage {
  feePercentage: number;
}
