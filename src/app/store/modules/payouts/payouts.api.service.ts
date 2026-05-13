import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import { Observable } from 'rxjs';

import { IPayout } from './interfaces/IPayout';
import { IPayoutsBalance } from './interfaces/IPayoutsBalance';
import { TPayoutsQuery } from './types/payouts.store.types';

@Injectable()
export class PayoutsApiService {
  constructor(private http: HttpClient) {}

  public getPayouts(
    merchantId: string,
    params: TPayoutsQuery,
  ): Observable<IPaginationData<IPayout>> {
    return this.http.get<IPaginationData<IPayout>>('@/payouts', {
      params: toHttpParams({ ...params, merchantId }),
    });
  }

  public getPayoutsBalance(): Observable<IPayoutsBalance> {
    return this.http.get<IPayoutsBalance>('@/payouts/balance');
  }

  public generateReport(query: TPayoutsQuery): Observable<void> {
    return this.http.post<void>('@/payouts/create-report', query);
  }
}
