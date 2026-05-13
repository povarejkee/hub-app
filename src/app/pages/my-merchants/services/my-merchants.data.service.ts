import { Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { InviteLink } from '@store/modules/merchants/interfaces/InviteLink';
import { IReseller } from '@store/modules/merchants/interfaces/IReseller';
import { IResellerSave } from '@store/modules/merchants/interfaces/IResellerSave';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { BehaviorSubject } from 'rxjs';

import { MyMerchantsDataFlags } from '../states/my-merchants.data.flags';
import { MyMerchantsQuery, TMyMerchantsActions } from '../types/my-merchants.types';

@Injectable()
export class MyMerchantsDataService extends ExtendsFactory(
  State({ flags: MyMerchantsDataFlags }),
  ServiceManager<TFullManagers, TMyMerchantsActions, MyMerchantsDataService>(),
) {
  public inviteLink$: BehaviorSubject<InviteLink> = new BehaviorSubject(null);

  constructor(private merchantsController: MerchantsController) {
    super();
  }

  public getResellers(): TableRowsRequest$<IReseller> {
    return (params: MyMerchantsQuery) => {
      return this.merchantsController.getResellers(params);
    };
  }

  public addReseller(candidate: IResellerSave): void {
    this.setState('flags', 'isSavedReseller', true);

    const next = (reseller: IReseller) => {
      this.setState('flags', 'isSavedReseller', false);
      this.action(new ServiceAction('invite-reseller', reseller));
    };

    this.merchantsController
      .addReseller(candidate)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-invite-reseller'));
  }

  public getResellerInviteLink(): void {
    const inviteLink: any = this.getStreamValue('inviteLink$');

    if (!inviteLink) {
      this.merchantsController
        .getResellerInviteLink()
        .pipe(this.untilDestroyed())
        .subscribe((link: InviteLink) => {
          this.emitToStream('inviteLink$', link);
        });
    }
  }
}
