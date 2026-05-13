import { EnSettlementFrequency } from '@store/modules/contract/enums/contract.enums';

export interface ITrustedPayments {
  isEnabled: boolean;
  period: EnSettlementFrequency; // Turnover period
  turnover: number; // Percentage of turnover
  limitPerUser: number; /// Maximum limit
  turnoverThreshold: number; // Turnover requirement
  totalLimit: number; // Total limit
}
