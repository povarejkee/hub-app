export interface ITransactionDetailsResponse extends ITransactionDetailsBase {
  paymentInfo: IPaymentInfoResponse;
}
export interface ITransactionDetails extends ITransactionDetailsBase {
  paymentInfo: IPaymentInfo;
}

export interface IPaymentInfoResponse extends IPaymentInfo {
  feeAmount: number;
  settlementAmount: number;
  settlementDate: string;
  settled: boolean;
}

export interface IPaymentInfo {
  amount: number;
  transactionType: number; // *EnTransactionType
  status: string; // * EnTransactionsStatus
  cardNumberLast4: string;
  country: string;
  bank: string;
  createdDate: string;
  currency: string;
  transactionId: string;
  orderId: string;
  finalisedDate: string;
  shop: string;
  url: string;
  bankTransactionId: string;
}

interface IMerchantInfo {
  id: string;
  name: string;
}

interface ICustomerInfo {
  id: string;
  email: string;
  ipAddress: string;
  userAgent: string;
}

interface ITransactionDetailsBase {
  customerInfo: ICustomerInfo;
  merchantInfo: IMerchantInfo;
}
