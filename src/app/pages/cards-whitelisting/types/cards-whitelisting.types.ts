import { FormControl } from '@angular/forms';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { ServiceAction } from '@noda-lib/utils/managers';
import { ICardWhitelisting } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelisting.interface';
import { ICardsWhitelistingImportResponse } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelistingImportResponse';

export type TCardsWhitelistingActions =
  | ServiceAction<'add-item', ICardWhitelisting>
  | ServiceAction<'edit-item', ICardWhitelisting>
  | ServiceAction<'remove-item', ICardWhitelisting>
  | ServiceAction<'import-file', ICardsWhitelistingImportResponse>
  | ServiceAction<'confirm-import'>;

export type TCardsWhitelistingQuery = {
  orderBy?: string;
  merchantId?: string;
} & object &
  IPage;

export type TWhitelistingRouteData = {
  merchantStoreKey: 'merchant' | 'accountMerchant';
};

export type TCardsWhitelistingEditModalForm = {
  customerId: FormControl<string>;
  cardNumber: FormControl<string>;
  email: FormControl<string>;
};
