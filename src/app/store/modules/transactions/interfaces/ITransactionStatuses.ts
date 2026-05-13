export interface ITransactionStatusChanges {
  bankId: string;
  status: string;
  createdAt: string;
}

export interface ITransactionStatus {
  status: string;
  statusChanges: Array<ITransactionStatusChanges>;
}

export interface ITransactionStatuses {
  id: string;
  statusChanges: Array<ITransactionStatus>;
  transactionStatus: string;
}
