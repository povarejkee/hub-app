import {
  EnRefillsAndNettingsStatus,
  EnRefillsAndNettingsType,
} from '@store/modules/settlement/enums/settlement.enums';
import { IRefillsAndNettingsChannel } from '@store/modules/settlement/interfaces/IRefillsAndNettingsChannel';
import { TCurrency } from '@store/types/store.types';

export interface IRefillsAndNettings {
  type: EnRefillsAndNettingsType;
  merchantName: string;
  merchantId: string;
  amount: number;
  currency: TCurrency;
  channel?: IRefillsAndNettingsChannel['name'];
  iban?: string;
  routingNumber?: string;
  sortCode?: string;
  senderName?: string;
  beneficiaryName?: string;
  bankInstitutionNumber?: string;
  transitNumber?: string;
  brlAccountNumber?: string;
  cadAccountNumber?: string;
  taxId?: string;
  accountName?: string;
  status: EnRefillsAndNettingsStatus;
  date: Date;
  bankReference?: string;
  id?: string;
}
