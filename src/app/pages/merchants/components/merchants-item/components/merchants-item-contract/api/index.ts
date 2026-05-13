import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { isNullish } from '@noda-lib/utils/handlers';
import {
  CacheRequest,
  GetRequest,
  PutRequest,
  useCache,
  useGet,
  usePut,
} from '@noda-lib/utils/http';
import { IContractHistoryItem } from '@page/merchants/components/merchants-item/components/merchants-item-contract/interfaces/IContractHistoryItem';
import {
  TContractUrlOpts,
  TGetHistoryContractUrlOpts,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/api-hub.types';
import { IContract } from '@store/modules/contract/interfaces/IContract';

import { ICardPayinsContract } from '../interfaces/ICardPayinsContract';

export class ContractApiHub {
  public getContract$: GetRequest<IContract, TContractUrlOpts> = useGet(
    '@/merchants/{{merchantId}}/contract/general',
  );

  public getContractsHistory$: GetRequest<
    IPaginationData<IContractHistoryItem>,
    TGetHistoryContractUrlOpts
  > = useGet('@/merchants/{{merchantId}}/contract/history');

  public saveContract$: PutRequest<IContract, IContract, TContractUrlOpts> = usePut(
    '@/merchants/{{merchantId}}/contract/general',
  );

  public getIntegrationOptions$: CacheRequest<SelectOption[]> = useCache({
    url: '@/contract/integrators',
    transform: (integrators: string[]) =>
      integrators.map((name: string) => new SelectOption(name, name)),
  });

  public cardPayinsContract$: GetRequest<ICardPayinsContract, TContractUrlOpts> = useGet({
    url: '@/merchants/{{merchantId}}/contract/cardPayins',
    transform: (contract: ICardPayinsContract) => this.transformContract(contract),
  });

  public saveCardPayinsContract$: PutRequest<
    ICardPayinsContract,
    ICardPayinsContract,
    TContractUrlOpts
  > = usePut('@/merchants/{{merchantId}}/contract/cardPayins');

  private transformContract(contract: ICardPayinsContract): ICardPayinsContract {
    if (isNullish(contract.settlementSettings.settlementDelayDays)) {
      contract.settlementSettings.settlementDelayDays = '1';
    }

    const billingEmailAddresses: string[] | string =
      contract.cardPayinsContract.billingEmailAddresses;
    if (Array.isArray(billingEmailAddresses)) {
      contract.cardPayinsContract.billingEmailAddresses = billingEmailAddresses.join(' ');
    }

    return contract;
  }
}
