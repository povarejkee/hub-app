export enum EnAccountBankSettingsValue {
  NotSet,
  C2BSetByMerchant, //* Yes // Success settings
  C2BSetByNoda, //* No, Merchant // Success settings
  SettlementRequested, //* No, Noda // Warning settings
  SettlementSet, //* No, Noda  // Success settings
}

export const EnIndustryType = {
  Adult: 'Adult',
  Cryptocurrency: 'Cryptocurrency',
  CBD: 'CBD',
  DatingServices: 'DatingServices',
  Demo: 'Demo',
  DigitalGoodsAndServices: 'DigitalGoodsAndServices',
  PhysicalProducts: 'PhysicalProducts',
  FinancialServices: 'FinancialServices',
  FinancialInstitutions: 'FinancialInstitutions',
  Investments: 'Investments',
  IGaming: 'IGaming',
  OnlineGaming: 'OnlineGaming',
  Marketplace: 'Marketplace',
  Travel: 'Travel',
  Services: 'Services',
  SkinsAndLootBoxes: 'SkinsAndLootBoxes',
  Other: 'Other',
} as const;

export enum EnCompanyStatus {
  'PendingApproval' = 'Pending Approval',
  'Approved' = 'Approved',
  'Blocked' = 'Blocked',
  'Onboarding' = 'Onboarding',
  'PreApproved' = 'Pre-approved',
}

export enum EnCompanyStatusAppearance {
  'PendingApproval' = 'info',
  'Approved' = 'success',
  'Blocked' = 'error',
  'Onboarding' = 'clear',
  'PreApproved' = 'additional',
}

export enum EnCompanyStatusIcon {
  'PendingApproval' = 'schedule',
  'Approved' = 'check-circle',
  'Blocked' = 'cancel',
  'Onboarding' = 'onboarding',
  'PreApproved' = 'check',
}

export enum EnCompanyRiskAppearance {
  'High' = 'error',
  'Medium' = 'warning',
  'Low' = 'success',
}

export enum EnCompanyStatusNumbers {
  'PendingApproval' = 1,
  'Approved' = 2,
  'Blocked' = 4,
  'Onboarding' = 5,
}

export enum EnManagerSelectionStatus {
  'By myself',
  'Dont remember',
  Selected,
}

export enum EnManagerSelectionID {
  'By myself' = 'by-myself',
  'Dont remember' = 'dont-remember',
}
