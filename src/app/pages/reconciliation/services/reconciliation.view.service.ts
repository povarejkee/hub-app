import { Injectable } from '@angular/core';
import { ExtendsFactory, ServiceManager, SignalState, State } from '@noda-lib/utils/managers';
import { ReconciliationDB } from '@page/reconciliation/db/reconciliation.db';
import { ReconciliationViewFlags } from '@page/reconciliation/states/reconciliation.view.flags';
import { ReconciliationViewState } from '@page/reconciliation/states/reconciliation.view.state';

@Injectable()
export class ReconciliationViewService extends ExtendsFactory(
  SignalState({
    flags: ReconciliationViewFlags,
    state: ReconciliationViewState,
  }),
  State({ db: ReconciliationDB }),
  ServiceManager(),
) {
  public destroy(): void {
    this.resetSignalStates(['state']);
  }
}
