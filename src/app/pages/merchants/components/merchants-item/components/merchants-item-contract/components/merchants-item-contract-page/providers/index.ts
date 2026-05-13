import { Provider } from '@angular/core';
import { provideApiHub } from '@noda-lib/utils/http';
import { provideState } from '@noda-lib/utils/state';
import { ContractApiHub } from '@page/merchants/components/merchants-item/components/merchants-item-contract/api';
import { ContractService } from '@page/merchants/components/merchants-item/components/merchants-item-contract/services/contract.service';
import { ContractState } from '@page/merchants/components/merchants-item/components/merchants-item-contract/state';

export const ContractProviders: Provider[] = [
  ContractService,
  provideApiHub(ContractApiHub),
  provideState(ContractState),
];
