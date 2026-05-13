import { TErrorStrategy } from '@core/modules/form/types/form.types';
import { TReconciliationItemModalMode } from '@page/reconciliation/types/reconciliation.types';

export class ReconciliationViewState {
  public modalMode: TReconciliationItemModalMode = 'readonly';
  public errorStrategy: TErrorStrategy = 'pristine';
}
