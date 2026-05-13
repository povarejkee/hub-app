import { Injectable } from '@angular/core';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { TCardsWhitelistingQuery } from '@page/cards-whitelisting/types/cards-whitelisting.types';
import { Observable } from 'rxjs';

import { CardsWhitelistingApiService } from './cards-whitelisting.api.service';
import { ICardWhitelisting } from './interfaces/ICardsWhitelisting.interface';
import { ICardsWhitelistingImportResponse } from './interfaces/ICardsWhitelistingImportResponse';

@Injectable()
export class CardsWhitelistingController {
  constructor(private cardsWhitelsitingApiService: CardsWhitelistingApiService) {}

  public fetch(query: TCardsWhitelistingQuery): Observable<IPaginationData<ICardWhitelisting>> {
    return this.cardsWhitelsitingApiService.fetch(query);
  }

  public fetchMerhantWhitelisting(
    query: TCardsWhitelistingQuery,
  ): Observable<IPaginationData<ICardWhitelisting>> {
    return this.cardsWhitelsitingApiService.fetchMerchantWhitelisting(query);
  }

  public editWhitelisting(item: ICardWhitelisting): Observable<ICardWhitelisting> {
    return this.cardsWhitelsitingApiService.editWhitelisting(item);
  }

  public editMerchantWhitelisting(
    merchantId: string,
    item: ICardWhitelisting,
  ): Observable<ICardWhitelisting> {
    return this.cardsWhitelsitingApiService.editMerchantWhitelisting(merchantId, item);
  }

  public addWhitelisting(item: ICardWhitelisting): Observable<ICardWhitelisting> {
    return this.cardsWhitelsitingApiService.addWhitelisting(item);
  }

  public addMerchantWhitelisting(
    merchantId: string,
    item: ICardWhitelisting,
  ): Observable<ICardWhitelisting> {
    return this.cardsWhitelsitingApiService.addMerchantWhitelisting(merchantId, item);
  }

  public deleteWhiteliting(id: string): Observable<void> {
    return this.cardsWhitelsitingApiService.deleteWhiteliting(id);
  }

  public deleteMerchantWhiteliting(merchantId: string, id: string): Observable<void> {
    return this.cardsWhitelsitingApiService.deleteMerchantWhiteliting(merchantId, id);
  }

  public importWhitelisting(file: FormData): Observable<ICardsWhitelistingImportResponse> {
    return this.cardsWhitelsitingApiService.importWhitelisting(file);
  }

  public importMerchantWhitelisting(
    merchantId: string,
    file: FormData,
  ): Observable<ICardsWhitelistingImportResponse> {
    return this.cardsWhitelsitingApiService.importMerchantWhitelisting(merchantId, file);
  }

  public confirmImportWhitelisting(id: string): Observable<void> {
    return this.cardsWhitelsitingApiService.confirmImportWhitelisting(id);
  }

  public confirmImportMerchantWhitelisting(merchantId: string, id: string): Observable<void> {
    return this.cardsWhitelsitingApiService.confirmImportMerchantWhitelisting(merchantId, id);
  }
}
