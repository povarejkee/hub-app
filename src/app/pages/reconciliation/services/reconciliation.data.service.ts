import { inject, Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  SignalState,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { ReconciliationDataFlags } from '@page/reconciliation/states/reconciliation.data.flags';
import { TReconciliationActions } from '@page/reconciliation/types/reconciliation.types';
import { IGetMerchantInfoParams } from '@store/modules/reconciliation/interfaces/IGetMerchantInfoParams';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';
import { IReconciliationMerchantInfo } from '@store/modules/reconciliation/interfaces/IReconciliationMerchantInfo';
import { ReconciliationApiService } from '@store/modules/reconciliation/reconciliation.api.service';
import { ReconciliationController } from '@store/modules/reconciliation/reconciliation.controller';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class ReconciliationDataService extends ExtendsFactory(
  ServiceManager<TFullManagers, TReconciliationActions, ReconciliationDataService>(),
  SignalState({ flags: ReconciliationDataFlags }),
) {
  private readonly reconciliationController: ReconciliationController =
    inject(ReconciliationController);
  private readonly reconciliationApiService: ReconciliationApiService =
    inject(ReconciliationApiService);

  public reconciliation$: BehaviorSubject<IReconciliation> = new BehaviorSubject<IReconciliation>(
    null,
  );

  public getReconciliations(): TableRowsRequest$<IReconciliation> {
    return (query: IPage) => this.reconciliationController.getReconciliations(query);
  }

  public getReconciliationById(id: string): void {
    const next = (reconciliation: IReconciliation): void => {
      this.emitToStream('reconciliation$', reconciliation);
    };

    this.reconciliationController
      .getReconciliationById(id)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public saveReconciliationDetails(candidate: Partial<IReconciliation>): void {
    const { id }: IReconciliation = this.getStreamValue('reconciliation$');

    this.setSignalState('flags', 'isSavingReconciliation', true);

    const next = (reconciliation: IReconciliation): void => {
      this.setSignalState('flags', 'isSavingReconciliation', false);
      this.action(new ServiceAction('save-reconciliation', reconciliation));
    };

    this.reconciliationController
      .saveReconciliationDetails(id, candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-save-reconciliation') });
  }

  public getMerchantName(params: IGetMerchantInfoParams): void {
    this.setSignalState('flags', 'isLoadingMerchant', true);

    const next = ({ merchantName }: IReconciliationMerchantInfo): void => {
      const reconciliationValue: IReconciliation = this.getStreamValue('reconciliation$');

      this.setSignalState('flags', 'isLoadingMerchant', false);
      this.action(new ServiceAction('get-merchant'));
      this.emitToStream('reconciliation$', { ...reconciliationValue, merchantName });
    };

    const error = (): void => {
      this.setSignalState('flags', 'isLoadingMerchant', false);
    };

    this.reconciliationApiService
      .getMerchantInfo(params)
      .pipe(this.untilDestroyed())
      .subscribe({
        next,
        error: this.onError('error-get-merchant', error),
      });
  }

  public destroy(): void {
    this.unsubscribe();
    this.resetSignalStates(['flags']);
    this.resetStreams(['reconciliation$']);
  }
}
