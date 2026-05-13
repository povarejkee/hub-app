import { TReconciliationOperationClassValue } from '@page/reconciliation/types/reconciliation.types';
import { EnReconciliationStatus } from '@store/modules/reconciliation/enums/reconciliation.enums';
import { TCurrency } from '@store/types/store.types';

export interface IReconciliation {
  amount: number;
  bankTransactionId: string;
  bankTransactionStatus: string;
  bankTransactionType: string;
  comment: string;
  currency: TCurrency;
  dateTime: Date;
  feeAmount: number;
  id: string;
  merchantId: string;
  merchantName: string;
  nodaAmount: number;
  nodaTransactionId: string;
  operationClass: TReconciliationOperationClassValue;
  period: string;
  reference: string;
  remitterIban: string;
  remitterName: string;
  status: EnReconciliationStatus;
}
