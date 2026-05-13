import { Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { EnTransactionStatus } from '@page/transactions/enums/transactions.enums';
import { TransactionsDataState } from '@page/transactions/states/transactions.data.state';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { ITransactionCreateRefund } from '@store/modules/transactions/interfaces/ITransactionCreateRefund';
import {
  ITransactionDetails,
  ITransactionDetailsResponse,
} from '@store/modules/transactions/interfaces/ITransactionDetails';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';
import {
  ITransactionStatus,
  ITransactionStatuses,
} from '@store/modules/transactions/interfaces/ITransactionStatuses';
import { TransactionsController } from '@store/modules/transactions/transactions.controller';
import { TransactionsQuery } from '@store/modules/transactions/types/transactions.store.types';
import { BehaviorSubject, map } from 'rxjs';
import { tap } from 'rxjs/operators';

import { TransactionsDataFlags } from '../states/transactions.data.flags';
import { TransactionActions } from '../types/transactions.types';

@Injectable()
export class TransactionsDataService extends ExtendsFactory(
  ServiceManager<TFullManagers, TransactionActions, TransactionsDataService>(),
  State({ flags: TransactionsDataFlags, state: TransactionsDataState }),
) {
  public transaction$: BehaviorSubject<ITransactionDetails> =
    new BehaviorSubject<ITransactionDetails>(null);
  public trackingStatuses$: BehaviorSubject<ITransactionStatuses> =
    new BehaviorSubject<ITransactionStatuses>(null);

  constructor(private transactionsController: TransactionsController) {
    super();
  }

  public getTransactions(): TableRowsRequest$<ITransaction> {
    return (params: TransactionsQuery) => {
      return this.transactionsController.fetch(params).pipe(
        tap(({ totalItems, allItems }: IPaginationData<ITransaction>) => {
          this.setState('state', 'totalItems', totalItems);
          this.setState('state', 'allItems', allItems);
        }),
      );
    };
  }

  public getTransactionById(id: string, isTest: boolean): void {
    this.setState('flags', 'isLoadingTransaction', true);

    const next = (transaction: ITransactionDetailsResponse): void => {
      this.setState('flags', 'isLoadingTransaction', false);
      this.emitToStream('transaction$', transaction);
    };

    this.transactionsController
      .getById(id, isTest)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-get-by-id') });
  }

  public generateReport(query: TransactionsQuery): void {
    this.setState('flags', 'isGeneratingReport', true);

    const next = () => {
      this.action(new ServiceAction('generate-report'));
    };

    this.transactionsController
      .generateReport(query)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-generate-report') });
  }

  public getRefunds(isTest: boolean): TableRowsRequest$<ITransactionRefund> {
    return () => {
      const transaction: ITransactionDetails = this.getStreamValue('transaction$');

      return this.transactionsController.getRefunds(transaction.paymentInfo.transactionId, isTest);
    };
  }

  public createRefund(candidate: ITransactionCreateRefund): void {
    this.setState('flags', 'isCreatingRefund', true);

    const transaction: ITransactionDetails = this.getStreamValue('transaction$');

    const next = (refund: ITransactionRefund): void => {
      this.setState('flags', 'isCreatingRefund', false);
      this.action(new ServiceAction('create-refund', refund));
    };

    this.transactionsController
      .createRefund(transaction.paymentInfo.transactionId, candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-create-refund') });
  }

  public getTrackingStatuses(transactionId: string, isTest: boolean): void {
    const next = (dataStatus: ITransactionStatuses): void => {
      this.emitToStream('trackingStatuses$', dataStatus);
    };

    this.transactionsController
      .getTrackingStatuses(transactionId, isTest)
      .pipe(
        map((dataStatus: ITransactionStatuses) => {
          /**
           * Скрываем все статусы с пустыми шагами по условию:
           * если транзакция завершена, то оставляем последний финальный статус и все непустые статусы выше
           * если не завершена, убираем все пустые статусы до текущего
           */
          const currentStatusIndex = dataStatus.statusChanges.findIndex(
            (step: ITransactionStatus, index: number) =>
              EnTransactionStatus[index] === dataStatus.transactionStatus ||
              (step.status as EnTransactionStatus) === EnTransactionStatus.Completed,
          );

          dataStatus.statusChanges = dataStatus.statusChanges.filter(
            (step: ITransactionStatus, index: number) => {
              return (
                (index < currentStatusIndex && step.statusChanges.length > 0) ||
                index >= currentStatusIndex
              );
            },
          );

          return dataStatus;
        }),
        this.untilDestroyed(),
      )
      .subscribe(next);
  }

  public destroy(): void {
    this.resetStates(['flags', 'state']);
    this.unsubscribe();
  }
}
