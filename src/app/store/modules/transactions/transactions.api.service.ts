import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TRangeDate } from '@core/modules/form/types/form.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import { ITransactionStatuses } from '@store/modules/transactions/interfaces/ITransactionStatuses';
import { TransactionsQuery } from '@store/modules/transactions/types/transactions.store.types';
import { Observable } from 'rxjs';

import { ITransaction } from './interfaces/ITransaction';
import { ITransactionCreateRefund } from './interfaces/ITransactionCreateRefund';
import { ITransactionDetails } from './interfaces/ITransactionDetails';
import { ITransactionRefund } from './interfaces/ITransactionRefund';
import { ITransactionsBalance } from './interfaces/ITransactionsBalance';

@Injectable()
export class TransactionsApiService {
  constructor(private http: HttpClient) {}

  public fetch(query: TransactionsQuery): Observable<IPaginationData<ITransaction>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<ITransaction>>(`@/transactions`, {
      params,
    });
  }

  public getById(id: string, isTest: boolean): Observable<ITransactionDetails> {
    const params: HttpParams = this.getIsTestParam(isTest);

    return this.http.get<ITransactionDetails>(`@/transactions/${id}`, { params });
  }

  public getBalance(period: TRangeDate): Observable<ITransactionsBalance> {
    const params: HttpParams = toHttpParams(period);

    return this.http.get<ITransactionsBalance>('@/transactions/amount', {
      params,
    });
  }

  public generateReport(query: TransactionsQuery): Observable<void> {
    return this.http.post<void>('@/transactions/create-report', query);
  }

  public getRefunds(
    transactionId: string,
    isTest: boolean,
  ): Observable<IPaginationData<ITransactionRefund>> {
    const params: HttpParams = this.getIsTestParam(isTest);

    return this.http.get<IPaginationData<ITransactionRefund>>(
      `@/transactions/${transactionId}/refunds`,
      {
        params,
      },
    );
  }

  public createRefund(
    transactionId: string,
    candidate: ITransactionCreateRefund,
  ): Observable<ITransactionRefund> {
    return this.http.post<ITransactionRefund>(`@/transactions/${transactionId}/refunds`, candidate);
  }

  public getTrackingStatuses(
    transactionId: string,
    isTest: boolean,
  ): Observable<ITransactionStatuses> {
    const params: HttpParams = this.getIsTestParam(isTest);

    return this.http.get<ITransactionStatuses>(`@/transactions/${transactionId}/statuses`, {
      params,
    });
  }

  private getIsTestParam(isTest: boolean): HttpParams {
    return isTest ? toHttpParams({ isTest }) : ({} as HttpParams);
  }
}
