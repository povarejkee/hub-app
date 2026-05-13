export enum EnDocumentsStatus {
  'Not requested',
  Requested,
  'In review',
  Done,
  Rejected,
  'Not required',
}

export enum EnDocumentsStatusTypes {
  'Not requested' = 'warning_dash',
  Requested = 'warning_exclamation',
  'In review' = 'default',
  Done = 'success',
  Rejected = 'error',
}
export enum EnDocumentsStatusAppearance {
  'In review' = 'info',
  Done = 'success',
  Rejected = 'error',
}

export enum EnDocumentsStatusIcons {
  'In review' = 'schedule',
  Done = 'check-circle',
  Rejected = 'cancel',
}

export enum EnDocumentMafMember {
  MANAGER = 0,
  OWNER = 1,
}
