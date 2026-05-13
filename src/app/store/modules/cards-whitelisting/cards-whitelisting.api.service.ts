import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import { TCardsWhitelistingQuery } from '@page/cards-whitelisting/types/cards-whitelisting.types';
import { Observable } from 'rxjs';

import { ICardWhitelisting } from './interfaces/ICardsWhitelisting.interface';
import { ICardsWhitelistingImportResponse } from './interfaces/ICardsWhitelistingImportResponse';

@Injectable()
export class CardsWhitelistingApiService {
  constructor(private http: HttpClient) {}

  public fetch(query: TCardsWhitelistingQuery): Observable<IPaginationData<ICardWhitelisting>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<ICardWhitelisting>>(`@/cards-whitelisting`, {
      params,
    });
  }

  public fetchMerchantWhitelisting(
    query: TCardsWhitelistingQuery,
  ): Observable<IPaginationData<ICardWhitelisting>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<ICardWhitelisting>>(
      `@/merchants/${query.merchantId}/cards-whitelisting`,
      {
        params,
      },
    );
  }

  public editWhitelisting(item: ICardWhitelisting): Observable<ICardWhitelisting> {
    const { id, ...rest }: ICardWhitelisting = item;

    return this.http.put<ICardWhitelisting>(`@/cards-whitelisting/${id}`, rest);
  }

  public editMerchantWhitelisting(
    merchantId: string,
    item: ICardWhitelisting,
  ): Observable<ICardWhitelisting> {
    const { id, ...rest }: ICardWhitelisting = item;

    return this.http.put<ICardWhitelisting>(
      `@/merchants/${merchantId}/cards-whitelisting/${id}`,
      rest,
    );
  }

  public addWhitelisting(item: ICardWhitelisting): Observable<ICardWhitelisting> {
    return this.http.post<ICardWhitelisting>(`@/cards-whitelisting`, item);
  }

  public addMerchantWhitelisting(
    merchantId: string,
    item: ICardWhitelisting,
  ): Observable<ICardWhitelisting> {
    return this.http.post<ICardWhitelisting>(`@/merchants/${merchantId}/cards-whitelisting`, item);
  }

  public deleteWhiteliting(id: string): Observable<void> {
    return this.http.delete<void>(`@/cards-whitelisting/${id}`);
  }

  public deleteMerchantWhiteliting(merchantId: string, id: string): Observable<void> {
    return this.http.delete<void>(`@/merchants/${merchantId}/cards-whitelisting/${id}`);
  }

  public importWhitelisting(file: FormData): Observable<ICardsWhitelistingImportResponse> {
    return this.http.post<ICardsWhitelistingImportResponse>(`@/cards-whitelisting/imports`, file);
  }

  public importMerchantWhitelisting(
    merchantId: string,
    file: FormData,
  ): Observable<ICardsWhitelistingImportResponse> {
    return this.http.post<ICardsWhitelistingImportResponse>(
      `@/merchants/${merchantId}/cards-whitelisting/imports`,
      file,
    );
  }

  public confirmImportWhitelisting(id: string): Observable<void> {
    return this.http.put<void>(`@/cards-whitelisting/imports/${id}`, null);
  }

  public confirmImportMerchantWhitelisting(merchnatId: string, id: string): Observable<void> {
    return this.http.put<void>(`@/merchants/${merchnatId}/cards-whitelisting/imports/${id}`, null);
  }
}
