import { IContractBankAccountOptions } from '../interfaces/IContractBankAccountOptions';

export type TAccountOptions = Omit<IContractBankAccountOptions, 'accountStatus'>;
