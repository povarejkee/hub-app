import { EnMerchantsItemC2B } from '@page/merchants/components/merchants-item/components/merchants-item-c2b/enums/merchants-item-c2b.enums';
import { TCurrency } from '@store/types/store.types';

import { IAccountBank } from '../interfaces/IAccountBankSettings';

export class AccountBank implements IAccountBank {
  public currency: TCurrency = EnMerchantsItemC2B.DEFAULT_CURRENCY;
  public beneficiaryName: string = null;
  public iban: string = null;
  public sortCode: string = null;
  public routingNumber: string = null;
  public bankInstitutionNumber: string = null;
  public transitNumber: string = null;
  public accountNumber: string = null;
  public taxId: string = null;
  public accountName: string = null;

  constructor(bank: Partial<IAccountBank> = null) {
    Object.assign(this, bank);
  }
}
