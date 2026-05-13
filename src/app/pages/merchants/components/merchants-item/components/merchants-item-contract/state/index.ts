import { TErrorStrategy } from '@core/modules/form/types/form.types';

export class ContractState {
  public formsErrorStrategy: TErrorStrategy = 'pristine';
  public isShowConfirmModal: boolean = false;
  public isCardPayinsFormDisabled: boolean = false;
}
