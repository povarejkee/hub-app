import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { excludeObjProps, isNullish } from '@noda-lib/utils/handlers';
import { TransactionsDB } from '@page/transactions/db/transactions.db';
import { TransactionDetails } from '@page/transactions/types/transactions.types';
import {
  IPaymentInfo,
  IPaymentInfoResponse,
  ITransactionDetails,
  ITransactionDetailsResponse,
} from '@store/modules/transactions/interfaces/ITransactionDetails';

import { MerchantsItemTransactionDetailsImports } from './imports/merchants-item-transaction-details.imports';

@Component({
    selector: 'ng-merchants-item-transaction-details',
    templateUrl: './merchants-item-transaction-details.component.html',
    styleUrls: ['./merchants-item-transaction-details.component.scss'],
    imports: MerchantsItemTransactionDetailsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemTransactionDetailsComponent {
  private readonly detailsTags: TransactionDetails = getDataFromDB(TransactionsDB, [
    'table',
    'details',
  ]);
  private transactionResponse: ITransactionDetailsResponse = null;

  public displayableTransaction: ITransactionDetails = null;

  @Output('close')
  private _close: EventEmitter<void> = new EventEmitter<void>();

  @Input() public transaction: ITransactionDetails;

  @Input('transaction')
  public set _transaction(transaction: ITransactionDetailsResponse) {
    if (transaction) {
      const parsedPaymentInfo: IPaymentInfo = excludeObjProps(transaction?.paymentInfo, [
        'feeAmount',
        'settlementAmount',
        'settlementDate',
        'settled',
      ]);
      const parsedTransaction: ITransactionDetails = {
        ...transaction,
        paymentInfo: parsedPaymentInfo,
      };

      this.transactionResponse = transaction;
      this.displayableTransaction = parsedTransaction;
    }
  }

  @Bind()
  public getFieldValue(value: string, field: string): string {
    const parser: (v: any) => string = this.detailsTags.valueParsers.get(field);

    return isNullish(value) ? '-' : parser ? parser(value) : value;
  }

  public getFieldLabel(part: keyof ITransactionDetails, field: string): string {
    return this.detailsTags.labels[part].get(field);
  }

  public getPartTitle(field: string): string {
    return this.detailsTags.titles.get(field);
  }

  public getFieldHint(field: string): string {
    const getHint: <T>(t: T) => string = this.detailsTags.hints.get(field);

    return this.detailsTags.hints.has(field)
      ? getHint<IPaymentInfoResponse>(this.transactionResponse.paymentInfo)
      : '';
  }

  public close(): void {
    this._close.emit();
  }
}
