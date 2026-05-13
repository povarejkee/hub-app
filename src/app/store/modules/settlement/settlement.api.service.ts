import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { toHttpParams } from '@noda-lib/utils/http';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { IRefillsAndNettingsChannel } from '@store/modules/settlement/interfaces/IRefillsAndNettingsChannel';
import { Observable } from 'rxjs';

@Injectable()
export class SettlementApiService {
  constructor(private http: HttpClient) {}

  public getRefillsAndNettings(query: IPage): Observable<IPaginationData<IRefillsAndNettings>> {
    const params: HttpParams = toHttpParams(query);

    return this.http.get<IPaginationData<IRefillsAndNettings>>('@/v1/refills-nettings', { params });
  }

  public createRefillsAndNettingsItem(item: IRefillsAndNettings): Observable<IRefillsAndNettings> {
    return this.http.put<IRefillsAndNettings>('@/v1/refills-nettings', item);
  }

  public editRefillsAndNettingsItem(item: IRefillsAndNettings): Observable<IRefillsAndNettings> {
    return this.http.patch<IRefillsAndNettings>(`@/v1/refills-nettings/${item.id}`, item);
  }

  public getRefillsAndNettingsChannels(): Observable<IRefillsAndNettingsChannel[]> {
    return this.http.get<IRefillsAndNettingsChannel[]>('@/v1/channels');
  }
}
