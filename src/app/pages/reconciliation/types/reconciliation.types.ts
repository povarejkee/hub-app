import { FormControl } from '@angular/forms';
import { RequestError, ServiceAction, TErrorEvent } from '@noda-lib/utils/managers';
import {
  EnReconciliationOperationClass,
  EnReconciliationStatus,
} from '@store/modules/reconciliation/enums/reconciliation.enums';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';

export type TReconciliationActions =
  | ServiceAction<'get-merchant'>
  | ServiceAction<'save-reconciliation', IReconciliation>;

export type TReconciliationActionError = RequestError<
  TErrorEvent<TReconciliationActions['type']>,
  any
>;

export type TReconciliationItemModalMode = 'editable' | 'readonly';

export type TReconciliationItemModalMainFormDB = {
  labels: Map<string, string>;
  valueParsers: Map<string, (v: any) => string>;
};

export type TReconciliationMainFormKeys = Array<keyof IReconciliation>;

export type TReconciliationDataToMatchForm = {
  comment: FormControl<string>;
  merchantId: FormControl<string>;
  merchantName: FormControl<string>;
  nodaTransactionId: FormControl<string>;
  operationClass: FormControl<TReconciliationOperationClassValue>;
  period: FormControl<string>;
  status: FormControl<EnReconciliationStatus>;
};

export type TIdControlID = Extract<
  keyof TReconciliationDataToMatchForm,
  'merchantId' | 'nodaTransactionId'
>;

export type TReconciliationOperationClassValue = keyof typeof EnReconciliationOperationClass;
