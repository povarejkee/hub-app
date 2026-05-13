// todo удалить, если бэку это будет не нужно. Пока что контракт без енамки
// export enum EnReconciliationBankType {
//   Deposit,
//   Payin,
// }

// todo удалить, если бэку это будет не нужно. Пока что контракт без енамки
// export enum EnReconciliationBankStatus {
//   Completed,
//   Executed,
// }

export enum EnReconciliationStatus {
  Imported,
  Unreconciled,
  Unallocated,
  Allocated,
  Reconciled,
}

export enum EnReconciliationStatusTypes {
  Unallocated = 'error',
  Allocated = 'warning',
  Reconciled = 'success',
}

export enum EnReconciliationOperationClass {
  Payin = 'Payin',
  Payout = 'Payout',
  Settlement = 'Settlement',
  Refill = 'Refill',
  PayinRefund = 'Refund',
  PayoutReversal = 'Payout Reversal',
  RefundReversal = 'Refund Reversal',
  PayinReversal = 'Payin Reversal',
  Fee = 'Fee',
  FeeReversal = 'Fee Reversal',
}
