import { IContract } from '@store/modules/contract/interfaces/IContract';
import { TMainContractFormValue } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract.types';

import { Contract } from '@store/modules/contract/models/Contract.model';

export interface IContractFormComponent {
  toFormValue(contract: IContract): void;

  toModelValue(
    contract: Contract,
    mainFormValue?: TMainContractFormValue
  ): void;

  resetThresholds?(): void;
}
