import { Injectable } from '@angular/core';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { IRefillsAndNettingsChannel } from '@store/modules/settlement/interfaces/IRefillsAndNettingsChannel';
import { SettlementApiService } from '@store/modules/settlement/settlement.api.service';
import { Observable } from 'rxjs';

@Injectable()
export class SettlementController {
  constructor(private settlementApiService: SettlementApiService) {}

  public getRefillsAndNettings(query: IPage): Observable<IPaginationData<IRefillsAndNettings>> {
    return this.settlementApiService.getRefillsAndNettings(query);
  }

  public createRefillsAndNettingsItem(item: IRefillsAndNettings): Observable<IRefillsAndNettings> {
    return this.settlementApiService.createRefillsAndNettingsItem(item);
  }

  public editRefillsAndNettingsItem(item: IRefillsAndNettings): Observable<IRefillsAndNettings> {
    return this.settlementApiService.editRefillsAndNettingsItem(item);
  }

  public getRefillsAndNettingsChannels(): Observable<IRefillsAndNettingsChannel[]> {
    return this.settlementApiService.getRefillsAndNettingsChannels();
  }
}
