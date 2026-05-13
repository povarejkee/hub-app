import {
  EnPayoutMethod,
  EnPayoutRejectReason,
  EnPayoutStatus,
} from '@store/modules/payouts/enums/payouts.store.enums';

export interface IPayout {
  id: string;
  amount: number;
  currency: string;
  beneficiaryName: string;
  beneficiaryRef: string;
  iban: string;
  createdAt: string;
  executedAt: string;
  fee: string;
  status: EnPayoutStatus;
  method: EnPayoutMethod;
  rejectReason: EnPayoutRejectReason;
  orderId: string;
}
