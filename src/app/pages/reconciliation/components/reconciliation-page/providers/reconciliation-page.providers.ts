import { Provider } from '@angular/core';
import { ReconciliationDataService } from '@page/reconciliation/services/reconciliation.data.service';
import { ReconciliationViewService } from '@page/reconciliation/services/reconciliation.view.service';

export const ReconciliationPageProviders: Provider[] = [
  ReconciliationDataService,
  ReconciliationViewService,
];
