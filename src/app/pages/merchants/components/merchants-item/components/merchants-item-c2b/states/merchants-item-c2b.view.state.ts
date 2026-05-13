import { TFormMode } from '@core/modules/form/types/form.types';
import {
  TMerchantItemC2BBankStatementModalType,
  TMerchantsItemC2BFormType,
  TMerchantsItemC2BViewStep,
} from '../types/merchants-item-c2b.types';

export class MerchantsItemC2BViewState {
  public step: TMerchantsItemC2BViewStep = null;
  public formType: TMerchantsItemC2BFormType = null;
  public formMode: TFormMode = null;
  public showModalType: TMerchantItemC2BBankStatementModalType = null;
}
