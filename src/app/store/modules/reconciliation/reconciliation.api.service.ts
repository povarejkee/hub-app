import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { excludeEmptyProps } from '@noda-lib/utils/handlers';
import { toHttpParams } from '@noda-lib/utils/http';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';
import { Observable } from 'rxjs';

import { IGetMerchantInfoParams } from './interfaces/IGetMerchantInfoParams';
import { IReconciliationMerchantInfo } from './interfaces/IReconciliationMerchantInfo';

@Injectable()
export class ReconciliationApiService {
  constructor(private http: HttpClient) {}

  public getReconciliations(query: IPage): Observable<IPaginationData<IReconciliation>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<IReconciliation>>(`@/v1/reconciliation`, {
      params,
    });
  }

  public getReconciliationById(id: string): Observable<IReconciliation> {
    return this.http.get<IReconciliation>(`@/v1/reconciliation/${id}`);
  }

  public getMerchantInfo(
    queryParams: IGetMerchantInfoParams,
  ): Observable<IReconciliationMerchantInfo> {
    const params: HttpParams = toHttpParams(excludeEmptyProps(queryParams));

    return this.http.get<IReconciliationMerchantInfo>('@/v1/reconciliation/merchantInfo', {
      params,
    });
  }

  public saveReconciliationDetails(
    id: string,
    candidate: Partial<IReconciliation>,
  ): Observable<IReconciliation> {
    return this.http.patch<IReconciliation>(`@/v1/reconciliation/${id}`, candidate);
  }
}
