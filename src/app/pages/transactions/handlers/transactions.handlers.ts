import { EnTransactionsRefundStatus } from '@store/modules/transactions/enums/transactions.enum';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';

export function getTotalRefundsAmount(refunds: ITransactionRefund[]): number {
  return Number(
    refunds
      ?.filter((r: ITransactionRefund): boolean => r.status !== EnTransactionsRefundStatus.Failed)
      .reduce((accum: number, r: ITransactionRefund): number => (accum += r.amount), 0)
      .toFixed(2),
  );
}
