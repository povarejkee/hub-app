import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { Bind } from '@noda-lib/utils/decorators';
import { excludeObjProps, isNullish } from '@noda-lib/utils/handlers';

import {
  IPaymentInfo,
  IPaymentInfoResponse,
  ITransactionDetails,
  ITransactionDetailsResponse,
} from '../../../../store/modules/transactions/interfaces/ITransactionDetails';
import { TransactionsViewService } from '../../services/transactions.view.service';
import { TransactionDetails } from '../../types/transactions.types';
import { TransactionsRefundsComponent } from '../transactions-refunds/transactions-refunds.component';
import { TransactionsItemImports } from './imports/transactions-item.imports';

@Component({
    selector: 'ng-transactions-item',
    templateUrl: './transactions-item.component.html',
    styleUrls: ['./transactions-item.component.scss'],
    exportAs: 'transactionItemRef',
    imports: TransactionsItemImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionsItemComponent {
  private readonly detailsTags: TransactionDetails = this.viewService.getDataFromDB([
    'table',
    'details',
  ]);
  private transactionResponse: ITransactionDetailsResponse = null;

  public displayableTransaction: ITransactionDetails = null;

  @Output('close')
  private _close: EventEmitter<void> = new EventEmitter<void>();

  @ContentChild('refundsRef', { read: TransactionsRefundsComponent })
  public refundsRef: TransactionsRefundsComponent;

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

  constructor(private viewService: TransactionsViewService) {}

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

  public canDeactivate(): Promise<boolean> {
    const isRefundsMode: boolean = Boolean(this.refundsRef);

    return isRefundsMode ? this.refundsRef.canDeactivate() : Promise.resolve(true);
  }

  public async close(): Promise<void> {
    const isCanDeactivate: boolean = await this.canDeactivate();

    if (isCanDeactivate) {
      this._close.emit();
    }
  }
}
