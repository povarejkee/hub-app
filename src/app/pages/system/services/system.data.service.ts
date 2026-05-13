import { Injectable } from '@angular/core';
import { RangeValue } from '@core/modules/form/classes/RangeValue';
import { getFirstAndLastElements, getWeekDays } from '@noda-lib/utils/handlers';
import { ExtendsFactory, ServiceManager, TFullManagers } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountController } from '@store/modules/account/account.controller';
import { ITransactionsBalance } from '@store/modules/transactions/interfaces/ITransactionsBalance';
import { TransactionsController } from '@store/modules/transactions/transactions.controller';
import { RootStore } from '@store/store/classes/Store.model';
import { BehaviorSubject, forkJoin } from 'rxjs';

import { TransactionsWeeksBalance, TSystemActions } from '../types/system.types';

@Injectable()
export class SystemDataService extends ExtendsFactory(
  ServiceManager<TFullManagers, TSystemActions, SystemDataService>(),
) {
  public transactionsBalance$: BehaviorSubject<TransactionsWeeksBalance> = new BehaviorSubject(
    null,
  );

  private rootStore: Store<RootStore> = useRootStore();

  constructor(
    private accountController: AccountController,
    private transactionsController: TransactionsController,
  ) {
    super();
  }

  public getAccountMerchant(): void {
    this.accountController.getAccountMerchant().pipe(this.untilDestroyed()).subscribe();
  }

  public getNavTransactionsBalance(): void {
    const previousWeekDates: Date[] = getWeekDays('previous-week');
    const currentWeekDates: Date[] = getWeekDays('current-week');
    const [
      prevWeekFirstDay,
      prevWeekLastDay,
    ]: [
      Date,
      Date,
    ] = getFirstAndLastElements(previousWeekDates);
    const [
      currWeekFirstDay,
      currWeekLastDay,
    ]: [
      Date,
      Date,
    ] = getFirstAndLastElements(currentWeekDates);
    const previousWeekPeriod: RangeValue<Date> = new RangeValue(prevWeekFirstDay, prevWeekLastDay);
    const currentWeekPeriod: RangeValue<Date> = new RangeValue(currWeekFirstDay, currWeekLastDay);

    const next = ([
      previousWeekBalance,
      currentWeekBalance,
    ]: ITransactionsBalance[]): void => {
      const balance: TransactionsWeeksBalance = {
        previousWeek: {
          balance: previousWeekBalance,
          period: previousWeekPeriod,
        },
        currentWeek: {
          balance: currentWeekBalance,
          period: currentWeekPeriod,
        },
      };

      this.rootStore.store.patch({ accountCurrency: balance.currentWeek.balance.currency });
      this.emitToStream('transactionsBalance$', balance);
    };

    forkJoin([
      this.transactionsController.getBalance(previousWeekPeriod.toJSON()),
      this.transactionsController.getBalance(currentWeekPeriod.toJSON()),
    ]).subscribe(next);
  }
}
