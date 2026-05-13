import { formatNumber, registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { ChangeDetectionStrategy, Component, input, InputSignal, OnInit } from '@angular/core';
import { TSignalState } from '@noda-lib/utils/managers';
import { SystemDataService } from '@page/system/services/system.data.service';
import { SystemViewService } from '@page/system/services/system.view.service';
import { SystemViewFlags } from '@page/system/states/system.view.flags';
import {
  TransactionsWeeksBalance,
  TransactionTemplateBalance,
  TransactionTemplateBalanceValue,
} from '@page/system/types/system.types';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { SystemTransactionsBalanceImports } from './imports/system-transactions-balance.imports';

@Component({
  selector: 'ng-system-transactions-balance',
  templateUrl: './system-transactions-balance.component.html',
  styleUrls: ['./system-transactions-balance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: SystemTransactionsBalanceImports,
})
export class SystemTransactionsBalanceComponent implements OnInit {
  protected readonly balance$: Observable<TransactionTemplateBalance> = this.getBalanceSub();

  protected readonly viewFlags: TSignalState<SystemViewFlags> =
    this.viewService.getFullSignalState('flags');

  protected readonly isOpen: InputSignal<boolean> = input.required();
  protected readonly isOnboarding: InputSignal<boolean> = input.required();

  constructor(
    private dataService: SystemDataService,
    private viewService: SystemViewService,
  ) {}

  ngOnInit(): void {
    this.dataService.getNavTransactionsBalance();
  }

  protected getBalanceSub(): Observable<TransactionTemplateBalance> {
    return this.dataService.getStream('transactionsBalance$').pipe(
      filter(Boolean),
      map(({ previousWeek, currentWeek }: TransactionsWeeksBalance) => {
        const current: TransactionTemplateBalanceValue = this.transformBalance(currentWeek);
        const previous: TransactionTemplateBalanceValue = this.transformBalance(previousWeek);

        return { current, previous };
      }),
    );
  }

  protected getIntegerPart(value: string): string {
    return value.slice(0, -3);
  }

  protected getFractionalPart(value: string): string {
    return value.slice(-3);
  }

  private transformBalance<K extends keyof TransactionsWeeksBalance>(
    value: TransactionsWeeksBalance[K],
  ): TransactionTemplateBalanceValue {
    registerLocaleData(localeDe);
    const amount: string = `${formatNumber(value.balance.amount, 'de-DE', '1.2')}`;

    return {
      amount,
      currency: value.balance.currency,
    };
  }
}
