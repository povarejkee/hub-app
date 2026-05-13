import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import { Observable } from 'rxjs';

import {
  ICreateShortLink,
  IShortLinkActiveStatus,
  IShortLinksItem,
  IShortLinksQuery,
} from './interfaces/IShortLinks';

@Injectable()
export class ShortLinksApiService {
  constructor(private http: HttpClient) {}

  public getShortLinks(query: IShortLinksQuery): Observable<IPaginationData<IShortLinksItem>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<IShortLinksItem>>('@/short-links', { params });
  }

  public postShortLinks(data: ICreateShortLink): Observable<IShortLinksItem> {
    return this.http.post<IShortLinksItem>('@/short-links', data);
  }

  public getShortLinkByID(id: string, merchantId: string): Observable<IShortLinksItem> {
    return this.http.get<IShortLinksItem>(`@/short-links/${id}`, {
      params: { merchantId },
    });
  }

  public putShortLinkByID(id: string, data: IShortLinkActiveStatus): Observable<IShortLinksItem> {
    return this.http.put<IShortLinksItem>(`@/short-links/${id}`, data);
  }
}
