import { Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { MerchantSave } from '@store/modules/merchants/models/MerchantSave.model';
import { MerchantsQuery } from '@store/modules/merchants/types/merchants.types';

import { MerchantsDataFlags } from '../states/merchants.data.flags';
import { MerchantActions } from '../types/merchants.types';

@Injectable()
export class MerchantsDataService extends ExtendsFactory(
  ServiceManager<TFullManagers, MerchantActions, MerchantsDataService>(),
  State({ flags: MerchantsDataFlags }),
) {
  constructor(private merchantsController: MerchantsController) {
    super();
  }

  public getMerchants(): TableRowsRequest$<IMerchant> {
    return (params: MerchantsQuery) =>
      this.merchantsController.fetch(params).pipe(this.untilDestroyed());
  }

  public addMerchant(merchant: MerchantSave): void {
    this.setState('flags', 'isSavedMerchant', true);

    const next = () => {
      this.setState('flags', 'isSavedMerchant', false);
      this.action(new ServiceAction('add-merchant'));
    };

    this.merchantsController
      .addMerchant(merchant)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-add-merchant'));
  }

  public destroy(): void {
    this.resetStates(['flags']);
    this.unsubscribe();
  }
}
