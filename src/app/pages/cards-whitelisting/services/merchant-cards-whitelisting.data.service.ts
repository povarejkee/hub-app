import { Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { CardsWhitelistingController } from '@store/modules/cards-whitelisting/cards-whitelisting.controller';
import { ICardWhitelisting } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelisting.interface';
import { ICardsWhitelistingImportResponse } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelistingImportResponse';
import { BehaviorSubject } from 'rxjs';

import { CardsWhitelistingDataFlags } from '../states/cards-whitelisting.data.flags';
import {
  TCardsWhitelistingActions,
  TCardsWhitelistingQuery,
} from '../types/cards-whitelisting.types';

@Injectable()
export class MerchantCardsWhitelistingDataService extends ExtendsFactory(
  State({ flags: CardsWhitelistingDataFlags }),
  ServiceManager<TFullManagers, TCardsWhitelistingActions>(),
) {
  public whitelisting$: BehaviorSubject<ICardWhitelisting> = new BehaviorSubject(null);

  constructor(private cardsWhitelistingController: CardsWhitelistingController) {
    super();
  }

  public getCardsWhitelisting(merchantId: string): TableRowsRequest$<ICardWhitelisting> {
    return (query: TCardsWhitelistingQuery) => {
      return this.cardsWhitelistingController.fetchMerhantWhitelisting({
        ...query,
        merchantId,
      });
    };
  }

  public editCardWhitelisting(merchantId: string, item: ICardWhitelisting): void {
    this.setState('flags', 'isEditing', true);

    const next = (item: ICardWhitelisting) => {
      this.setState('flags', 'isEditing', false);
      this.action(new ServiceAction('edit-item', item));
    };

    this.cardsWhitelistingController
      .editMerchantWhitelisting(merchantId, item)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-edit-item'));
  }

  public addCardWhitelisting(merchantId: string, item: ICardWhitelisting): void {
    this.setState('flags', 'isEditing', true);

    const next = (item: ICardWhitelisting) => {
      this.setState('flags', 'isEditing', false);
      this.action(new ServiceAction('add-item', item));
    };

    this.cardsWhitelistingController
      .addMerchantWhitelisting(merchantId, item)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-add-item'));
  }

  public removeCardWhitelisting(merchantId: string, item: ICardWhitelisting): void {
    this.setState('flags', 'isRemoving', true);

    const next = () => {
      this.setState('flags', 'isRemoving', false);
      this.action(new ServiceAction('remove-item', item));
    };

    this.cardsWhitelistingController
      .deleteMerchantWhiteliting(merchantId, item.id)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-remove-item'));
  }

  public importWhitelisting(merchantId: string, file: FormData): void {
    const next = (response: ICardsWhitelistingImportResponse) => {
      this.setState('flags', 'isImporting', false);
      this.action(new ServiceAction('import-file', response));
    };

    this.setState('flags', 'isImporting', true);

    this.cardsWhitelistingController
      .importMerchantWhitelisting(merchantId, file)
      .subscribe(next, this.onError('error-import-file'));
  }

  public confirmImportWhitelisting(merchantId: string, id: string): void {
    const next = () => {
      this.setState('flags', 'isConfirmingImport', false);
      this.action(new ServiceAction('confirm-import'));
    };

    this.setState('flags', 'isConfirmingImport', true);

    this.cardsWhitelistingController
      .confirmImportMerchantWhitelisting(merchantId, id)
      .subscribe(next, this.onError('error-confirm-import'));
  }
}
