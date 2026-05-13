import { Injectable } from '@angular/core';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { ExtendsFactory, ServiceManager, SignalState, State } from '@noda-lib/utils/managers';
import { TDocumentForm } from '@page/merchants/components/merchants-item/types/merchants-item.types';

import { MerchantsItemDB } from '../db';
import { MerchantItemViewFlags } from '../states/merchants-item.view.flags';
import { MerchantsItemViewState } from '../states/merchants-item.view.state';

@Injectable()
export class MerchantsItemViewService extends ExtendsFactory(
  SignalState({
    flags: MerchantItemViewFlags,
    state: MerchantsItemViewState,
  }),
  State({
    db: MerchantsItemDB,
  }),
  ServiceManager(),
) {
  public getTableColumns(): TableColumn[] {
    return this.getDataFromDB(['columns']);
  }

  public toggleDeclineModal(formType: TDocumentForm): void {
    this.setSignalState('state', 'declineModal', formType);
  }

  public toggleEditModal(formType: TDocumentForm): void {
    this.setSignalState('state', 'editModal', formType);
  }
}
