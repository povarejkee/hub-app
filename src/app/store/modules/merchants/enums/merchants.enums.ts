export enum EnMerchantStatus {
  'Pending approval' = 1,
  Approved = 2,
  Blocked = 4,
  Onboarding = 5,
  'Pre-approved' = 6,
}

export enum EnMerchantStatusAppearance {
  'Pending review' = 'warning',
  'Pending approval' = 'info',
  Approved = 'success',
  Blocked = 'error',
  'Pre-approved' = 'additional',
  Onboarding = 'default',
}

export enum EnMerchantStatusAppearanceOld {
  'Pending review' = 'warning',
  'Pending approval' = 'warning',
  Approved = 'success',
  Blocked = 'error',
  'Pre-approved' = 'additional',
  Onboarding = 'default',
}

export enum EnMerchantStatusIcon {
  'Pending approval' = 'schedule',
  'Blocked' = 'cancel',
}

export enum EnManagerSelectionStatus {
  'By myself',
  'Dont remember',
  Selected,
}
