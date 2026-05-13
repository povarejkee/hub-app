import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { IMerchantLimits } from '@store/modules/merchants/interfaces/IMerchantLimits';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { TMerchantLimitsBody } from '@store/modules/merchants/types/merchants.types';
import { BehaviorSubject } from 'rxjs';

import { MerchantsItemLimitsDataFlags } from '../states/merchants-item-limits.data.flags';
import { TMerchantItemLimitsActions } from '../types/merchants-item-limits.types';

@Injectable()
export class MerchantsItemLimitsDataService extends ExtendsFactory(
  State({
    flags: MerchantsItemLimitsDataFlags,
  }),
  ServiceManager<TFullManagers, TMerchantItemLimitsActions, MerchantsItemLimitsDataService>(),
) {
  public limits$: BehaviorSubject<IMerchantLimits> = new BehaviorSubject(null);

  constructor(private merchantsController: MerchantsController) {
    super();
  }

  public getLimits(merchantId: string): void {
    this.setState('flags', 'isLoadingLimits', true);

    const next = (limits: IMerchantLimits) => {
      this.setState('flags', 'isLoadingLimits', false);
      this.emitToStream('limits$', limits);
      this.action(new ServiceAction('get-limits', limits));
    };

    this.merchantsController
      .getLimits(merchantId)
      .pipe(this.untilDestroyedByType('get-limits'))
      .subscribe(next);
  }

  public saveLimits(merchantId: string, candidate: TMerchantLimitsBody): void {
    this.setState('flags', 'isSavedLimits', true);

    const next = (limits: IMerchantLimits) => {
      this.setState('flags', 'isSavedLimits', false);
      this.emitToStream('limits$', limits);
      this.action(new ServiceAction('save-limits', limits));
    };

    this.merchantsController
      .saveLimits(merchantId, candidate)
      .pipe(this.untilDestroyedByType('save-limits'))
      .subscribe({ next, error: this.onError('error-save-limits') });
  }
}
