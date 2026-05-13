export interface INavFeatures {
  extraFeatures: TExtraFeatures;
  features: TFeatures;
}

type TFeatureFlags<T extends string> = Record<T, boolean>;

export type TFeatureKeys =
  | 'dashboard'
  | 'integration'
  | 'limits'
  | 'merchantsList'
  | 'myAccount'
  | 'myMerchants'
  | 'onboarding'
  | 'payouts'
  | 'reconciliation'
  | 'reports'
  | 'settings'
  | 'settlementMgmt'
  | 'transactions'
  | 'trustedPayments';

export type TExtraFeatureKeys = 'dataEnrichment' | 'paymentLinks';

export type TFeatures = TFeatureFlags<TFeatureKeys>;
export type TExtraFeatures = TFeatureFlags<TExtraFeatureKeys>;
export type TAllFeatureKeys = TExtraFeatureKeys | TFeatureKeys;
