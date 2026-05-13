import { EnTransactionDeclineReason } from '@page/transactions/enums/transactions.enums';
import { EnPayoutMethod } from '@store/modules/payouts/enums/payouts.store.enums';
import { EnTransactionType } from '@store/modules/transactions/enums/transactions.enum';
import { TCurrency } from '@store/types/store.types';

export interface ITransaction {
  amount: number;
  bank: string;
  bankTransactionId: string;
  cardNumberLast4: string;
  country: string;
  createdDate: Date;
  currency: TCurrency;
  customerId: string;
  declineReason: keyof typeof EnTransactionDeclineReason;
  email: string;
  feeAmount: number;
  finalisedDate: Date;
  id: string;
  isQrCodePayment: boolean;
  method: EnPayoutMethod;
  orderId: string;
  originalPaymentId: string;
  referenceId: string;
  remitterIban: string;
  remitterName: string;
  settled: boolean;
  settlementAmount: number;
  settlementDate: Date;
  status: string;
  type: EnTransactionType;
  url: string;
  userAgent: string;
}
