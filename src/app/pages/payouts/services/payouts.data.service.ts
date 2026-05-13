import { Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IPayoutsBalance } from '@store/modules/payouts/interfaces/IPayoutsBalance';
import { PayoutsController } from '@store/modules/payouts/payouts.controller';
import { TPayoutsQuery } from '@store/modules/payouts/types/payouts.store.types';
import { RootStore } from '@store/store/classes/Store.model';
import { BehaviorSubject } from 'rxjs';

import { PayoutsDataFlags } from '../states/payouts.data.flags';
import { TPayoutsActions } from '../types/payouts.types';

@Injectable()
export class PayoutsDataService extends ExtendsFactory(
  State({
    flags: PayoutsDataFlags,
  }),
  ServiceManager<TFullManagers, TPayoutsActions, PayoutsDataService>(),
) {
  public payoutsBalance$: BehaviorSubject<IPayoutsBalance> = new BehaviorSubject(null);

  private rootStore: Store<RootStore> = useRootStore();

  constructor(private payoutsController: PayoutsController) {
    super();
  }

  public getPayouts(): TableRowsRequest$ {
    return (query: TPayoutsQuery) => {
      const { id: merchantId }: IMerchant = this.rootStore.store.get('accountMerchant');

      return this.payoutsController.getPayouts(merchantId, query);
    };
  }

  public getPayoutsBalance(): void {
    this.setState('flags', 'isLoadingBalance', true);

    const next = (balance: IPayoutsBalance) => {
      this.setState('flags', 'isLoadingBalance', false);
      this.emitToStream('payoutsBalance$', balance);
    };

    this.payoutsController.getPayoutsBalance().pipe(this.untilDestroyed()).subscribe(next);
  }

  public generateReport(query: TPayoutsQuery): void {
    this.setState('flags', 'isGeneratingReport', true);

    const next = () => {
      this.action(new ServiceAction('generate-report'));
    };

    this.payoutsController
      .generateReport(query)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-generate-report'));
  }

  public destroy(): void {
    this.resetStreams(['payoutsBalance$']);
    this.resetStates(['flags']);
  }
}
