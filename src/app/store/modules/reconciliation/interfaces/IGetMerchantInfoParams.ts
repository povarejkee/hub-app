import { TReconciliationOperationClassValue } from '@page/reconciliation/types/reconciliation.types';

export interface IGetMerchantInfoParams {
  merchantId: string;
  operationClass: TReconciliationOperationClassValue;
  operationId: string;
}
