export enum EnReportStatus {
  Processing = 1,
  Failed = 2,
  Done = 3,
}

export enum EnReportType {
  Transactions = 0,
  Payouts = 2,
  'Settlement reports' = 4,
  'Settlement statements' = 5,
}

export enum EnReport {
  TIME_FORMAT = 'dd-MM-yyyy HH:mm:ss',
}

export enum EnReportNotification {
  FAILED = 'report_failed',
  COMPLETED = 'report_completed',
}
