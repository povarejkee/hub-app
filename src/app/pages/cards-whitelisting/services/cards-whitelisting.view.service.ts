import { Injectable } from '@angular/core';

import { ExtendsFactory } from '@noda-lib/utils/managers';
import { State } from '@noda-lib/utils/managers';
import { CardsWhitelistingDB } from '../db/cards-whitelisting.db';
import { CardsWhitelistingViewFlags } from '../states/cards-whitelisting.view.flags';
import { CardsWhitelistingViewState } from '../states/cards-whitelisting.view.state';
import { TFormMode } from '@core/modules/form/types/form.types';
import { ICardsWhitelistingImportResponse } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelistingImportResponse';

@Injectable()
export class CardsWhitelistingViewService extends ExtendsFactory(
  State({
    db: CardsWhitelistingDB,
    flags: CardsWhitelistingViewFlags,
    state: CardsWhitelistingViewState,
  })
) {
  public toggleShowEditModal(flag: boolean): void {
    this.setState('flags', 'isShowEditModal', flag);
  }

  public setEditModalType(type: TFormMode): void {
    this.setState('state', 'editModalType', type);
  }

  public toggleShowImportModal(flag: boolean): void {
    this.setState('flags', 'isShowImportModal', flag);
  }

  public toggleShowImportConfirmModal(flag: boolean): void {
    this.setState('flags', 'isShowImportConfirmModal', flag);
  }

  public setImportResponse(response: ICardsWhitelistingImportResponse): void {
    this.setState('state', 'importResponse', response);
  }
}
