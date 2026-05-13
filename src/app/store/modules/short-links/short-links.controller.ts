import { Injectable } from '@angular/core';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';
import { Observable } from 'rxjs';

import {
  ICreateShortLink,
  IShortLinkActiveStatus,
  IShortLinksItem,
  IShortLinksQuery,
} from './interfaces/IShortLinks';
import { ShortLinksApiService } from './short-links.api.service';
import { ShortLinksControllerFlags } from './states/short-links.controller.flags';

@Injectable()
export class ShortLinksController extends ExtendsFactory(
  State({ flags: ShortLinksControllerFlags }),
) {
  constructor(private shortLinksService: ShortLinksApiService) {
    super();
  }

  public getShortLinks(query: IShortLinksQuery): Observable<IPaginationData<IShortLinksItem>> {
    return this.shortLinksService.getShortLinks(query);
  }

  public postShortLinks(data: ICreateShortLink): Observable<IShortLinksItem> {
    return this.shortLinksService.postShortLinks(data);
  }

  public getShortLinkByID(id: string, merchantId: string): Observable<IShortLinksItem> {
    return this.shortLinksService.getShortLinkByID(id, merchantId);
  }

  public putShortLinkByID(id: string, data: IShortLinkActiveStatus): Observable<IShortLinksItem> {
    return this.shortLinksService.putShortLinkByID(id, data);
  }
}
