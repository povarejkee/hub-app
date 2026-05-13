import { TFormMode } from '@core/modules/form/types/form.types';
import { ICardsWhitelistingImportResponse } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelistingImportResponse';

export class CardsWhitelistingViewState {
  editModalType: TFormMode;
  importResponse: ICardsWhitelistingImportResponse;
}
