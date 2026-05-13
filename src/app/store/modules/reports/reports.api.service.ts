import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import { Observable } from 'rxjs';

import { IReport } from './interfaces/IReport';

@Injectable()
export class ReportsApiService {
  constructor(private http: HttpClient) {}

  public getReports(query: IPage): Observable<IPaginationData<IReport>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<IReport>>('@/reports', { params });
  }

  public removeReport(reportId: string): Observable<IReport> {
    return this.http.delete<IReport>('@/reports', {
      params: toHttpParams({ id: reportId }),
    });
  }
}
