import { EnCurrency } from '@core/enums/currency.enum';
import {
  TCardPayinsContract,
  TFixedFees,
  TSettlementFees,
  TSettlementSettings,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

export interface ICardPayinsContract {
  cardPayinsContract: TCardPayinsContract;
  changesComment: string;
  comment: string;
  fixedFees: TFixedFees;
  hasChanged: boolean;
  primaryCurrency: EnCurrency;
  settlementFees: TSettlementFees;
  settlementSettings: TSettlementSettings;
}
