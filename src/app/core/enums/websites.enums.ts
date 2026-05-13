export enum EnWebsitesStatus {
  InReview = 'In review',
  Rejected = 'Rejected',
  Approved = 'Approved',
  ActionNeeded = 'Action needed',
}

export enum EnWebsitesStatusAppearance {
  InReview = 'info',
  Approved = 'success',
  Rejected = 'error',
  ActionNeeded = 'warning',
}

export enum EnWebsitesStatusReason {
  Rejected = 'Provide the reason for rejection*',
  ActionNeeded = 'Specify what action is required from the merchant*',
}
