import { Injectable } from '@angular/core';
import { ExtendsFactory } from '@noda-lib/utils/managers';
import { State } from '@noda-lib/utils/managers';
import { MyMerchantsDB } from '../db/my-merchants.db';
import { MyMerchantsViewFlags } from '../states/my-merchants.view.flags';
@Injectable()
export class MyMerchantsViewService extends ExtendsFactory(
  State({ flags: MyMerchantsViewFlags, db: MyMerchantsDB })
) {
  constructor() {
    super();
  }

  public showInviteMerchantModal(flag: boolean): void {
    this.setState('flags', 'isShowInviteMerchantModal', flag);
  }
}
