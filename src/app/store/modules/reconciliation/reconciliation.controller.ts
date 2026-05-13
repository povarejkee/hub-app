import { Injectable } from '@angular/core';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';
import { Observable } from 'rxjs';

import { ReconciliationApiService } from './reconciliation.api.service';

@Injectable()
export class ReconciliationController {
  constructor(private reconciliationService: ReconciliationApiService) {}

  public getReconciliations(query: IPage): Observable<IPaginationData<IReconciliation>> {
    return this.reconciliationService.getReconciliations(query);
  }

  public getReconciliationById(id: string): Observable<IReconciliation> {
    return this.reconciliationService.getReconciliationById(id);
  }

  public saveReconciliationDetails(
    id: string,
    candidate: Partial<IReconciliation>,
  ): Observable<IReconciliation> {
    return this.reconciliationService.saveReconciliationDetails(id, candidate);
  }
}
