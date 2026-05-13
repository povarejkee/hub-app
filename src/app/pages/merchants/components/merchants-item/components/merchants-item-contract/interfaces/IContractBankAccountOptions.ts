import { TCurrency } from '@store/types/store.types';

export interface IContractBankAccountOptions {
  accountStatus: string;
  beneficiaryName: string;
  currency: TCurrency;
  iban: string;
  sortCode: string;
  routingNumber: string;
}
