import {
  IContract,
  IFeePercentage,
  IFeesData,
  IGeneralMerchantData,
  IPayinsContractData,
  IPayoutsContractData,
} from '@store/modules/contract/interfaces/IContract';
import { TCurrency } from '@store/types/store.types';

export class Contract implements IContract {
  public generalMerchantData: IGeneralMerchantData = null;
  public payinsContractData: IPayinsContractData = null;
  public payoutsContractData: IPayoutsContractData = null;
  public primaryCurrency: TCurrency;
  public feesData: IFeesData;
  public refillContractData: IFeePercentage;
  public nettingContractData: IFeePercentage;

  public set<K extends keyof Contract, V extends Contract[K]>(
    this: Contract,
    key: K,
    value: V,
  ): void {
    this[key] = value;
  }
}
