import { ValueFormatter } from '@core/classes/ValueFormatter';
import {
  EnRefillsAndNettingsStatus,
  EnRefillsAndNettingsType,
} from '@store/modules/settlement/enums/settlement.enums';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { IRefillsAndNettingsChannel } from '@store/modules/settlement/interfaces/IRefillsAndNettingsChannel';
import { TCurrency } from '@store/types/store.types';

export class RefillNettingItem implements IRefillsAndNettings {
  public type: EnRefillsAndNettingsType;
  public merchantName: string;
  public merchantId: string;
  public amount: number;
  public currency: TCurrency;
  public channel?: IRefillsAndNettingsChannel['name'];
  public iban?: string;
  public senderName?: string;
  public status: EnRefillsAndNettingsStatus;
  public date: Date;
  public bankReference?: string;
  public id?: string;

  constructor(item: Partial<IRefillsAndNettings> = null) {
    Object.assign(this, item);
    if (this.iban) {
      this.iban = ValueFormatter.iban(this.iban);
    }
  }

  public set<K extends keyof IRefillsAndNettings, V extends IRefillsAndNettings[K]>(
    this: IRefillsAndNettings,
    key: K,
    value: V,
  ): void {
    this[key] = value;
  }
}
