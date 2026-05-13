import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { TForm } from '@core/modules/form/types/form.types';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import {
  EnDays,
  EnFrequencies,
  EnMerchantAcquiringLocations,
  EnThresholdErrors,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/card-payins-contract.enums';

type TWithIndex<T> = T & { index: number };
type TDay = keyof typeof EnDays;

export type TCardTypes = 'MasterCard' | 'Other' | 'Visa';

export type TSchemeData = {
  cardTypes: string;
  percentage: string;
};

export type ThresholdToSave = TWithIndex<{ threshold: Threshold }>;

export type TActiveThreshold = TWithIndex<Threshold>;

export type ThresholdAction = 'delete' | 'duplicate' | 'edit';

export type TCardChip = {
  option: TCardTypes;
  icon?: string;
};

export type TSchemeInfo = {
  control: string;
  description: string;
  title: string;
};

export type TFee = {
  fix: string;
  minimal: string;
  percentage: string;
};

export type TScheme = {
  cardTypes: TCardTypes[];
  globalFee: TFee;
  localFee: TFee;
};

export type Threshold = {
  lowerThreshold: string;
  schemes: TScheme[];
  upperThreshold: string;
};

export type TSettlementFees = {
  thresholds: Threshold[];
};

export type TCardPayinsContract = {
  merchantAcquiringLocation: keyof typeof EnMerchantAcquiringLocations;
  billingEmailAddresses: string[] | string;
  contractNumber: string;
  startDate: string;
};

export type TFixedFees = {
  arbitration: string;
  chargeback: string;
  decline: string;
  monthlyMaintenance: string;
  prearbitration: string;
  refund: string;
  rollingReservePercentage: string;
  rollingReservePeriod: string;
  setup: string;
};

export type TSettlementSettings = {
  frequency: keyof typeof EnFrequencies;
  minimalSettlementAmount: number;
  settlementCurrencies: TSettlementCurrency[];
  settlementDays: TDay[];
  settlementDelayDays: string;
  settlementFixedFee: number;
  settlementPercentageFee: number;
};

// *Form Types
export type TFeeForm = TForm<TFee>;
export type TSchemeForm = {
  cardTypes: FormControl<TCardTypes[]>;
  globalFee: FormGroup<TFeeForm>;
  localFee: FormGroup<TFeeForm>;
};
export type TSchemesControl = FormGroup<TSchemeForm>;
export type ThresholdForm = {
  lowerThreshold: FormControl<string>;
  schemes: FormArray<TSchemesControl>;
  upperThreshold: FormControl<string>;
};
export type ThresholdControl = FormControl<Threshold[]>;
export type TSettlementForm = {
  thresholds: ThresholdControl;
};
export type TCardPayinsContractForm = TForm<TCardPayinsContract>;
export type TFixedFeesForm = TForm<TFixedFees>;
export type TSettlementSettingsForm = {
  frequency: FormControl<keyof typeof EnFrequencies>;
  minimalSettlementAmount: FormControl<number>;
  settlementCurrencies: FormGroup<TForm<TSettlementCurrency>>;
  settlementDays: FormControl<TDay[]>;
  settlementDelayDays: FormControl<string>;
  settlementFixedFee: FormControl<number>;
  settlementPercentageFee: FormControl<number>;
};

// *AsyncValidationProperties
export type TSettlementFeesAsyncValidationProperties =
  typeof MerchantsItemContractDb.payinsContract.asyncValidationProperties;

// *Threshold validation
export type ThresholdRange = {
  lowerThreshold: number;
  upperThreshold: number;
};
export type ThresholdMap = Partial<{
  [K in TCardTypes]: ThresholdRange[];
}>;
export type ThresholdErrorType = (typeof EnThresholdErrors)[keyof typeof EnThresholdErrors];

export type TSchemeDropdownTemplate =
  | 'dropdownFullActions'
  | 'dropdownOnlyDelete'
  | 'dropdownOnlyDuplicate';

// *Settlement currencies
export type TProcessingCurrencies = {
  conversionMarginPercent: number;
  currencies: string[];
};

export type TSettlementCurrency = {
  currency: string;
  isDefault: boolean;
  processingCurrencies: TProcessingCurrencies[];
};

export type TSettlementCurrencyToSave = TWithIndex<{ settlementCurrency: TSettlementCurrency }>;

export type TActiveSettlementCurrency = TWithIndex<TSettlementCurrency>;

export type TSettlementContentDescription = {
  additional: string;
  default: string;
};
export type TSettlementCurrencyContent = {
  processingSectionDescription: TSettlementContentDescription;
  settlementSectionDescription: TSettlementContentDescription;
};
