import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  SignalState,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { SettlementRefillsAndNettingsDataFlags } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.data.flags';
import { SettlementRefillsAndNettingsDataState } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.data.state';
import { TRefillsAndNettingsDataActions } from '@page/settlement/components/settlement-refills-and-nettings/types/refills-and-nettings.types';
import { IMerchantCurrencies } from '@store/modules/merchants/interfaces/IMerchantCurrencies';
import { IMerchantSearch } from '@store/modules/merchants/interfaces/IMerchantSearch';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { IRefillsAndNettingsChannel } from '@store/modules/settlement/interfaces/IRefillsAndNettingsChannel';
import { SettlementController } from '@store/modules/settlement/settlement.controller';
import { TCurrency } from '@store/types/store.types';
import { BehaviorSubject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

@Injectable()
export class SettlementRefillsAndNettingsDataService extends ExtendsFactory(
  SignalState({
    flags: SettlementRefillsAndNettingsDataFlags,
    state: SettlementRefillsAndNettingsDataState,
  }),
  ServiceManager<
    TFullManagers,
    TRefillsAndNettingsDataActions,
    SettlementRefillsAndNettingsDataService
  >(),
) {
  public formData$: BehaviorSubject<IRefillsAndNettings> = new BehaviorSubject<IRefillsAndNettings>(
    null,
  );

  constructor(
    private settlementRefillsAndNettingsController: SettlementController,
    private merchantsController: MerchantsController,
  ) {
    super();
  }

  public getRefillsAndNettings(): TableRowsRequest$<IRefillsAndNettings> {
    return (query: IPage) =>
      this.settlementRefillsAndNettingsController.getRefillsAndNettings(query);
  }

  public createRefillsAndNettingsItem(item: IRefillsAndNettings): void {
    this.setSignalState('flags', 'isSavingRefillsAndNettingsItem', true);

    const next = (item: IRefillsAndNettings) => {
      this.setSignalState('flags', 'isSavingRefillsAndNettingsItem', false);
      this.action(new ServiceAction('create-refills-and-nettings-item', item));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setSignalState('flags', 'isSavingRefillsAndNettingsItem', false);
      this.onError('error-create-refills-and-nettings-item')(e);
    };

    this.settlementRefillsAndNettingsController
      .createRefillsAndNettingsItem(item)
      .subscribe({ next, error });
  }

  public editRefillsAndNettingsItem(item: IRefillsAndNettings): void {
    this.setSignalState('flags', 'isSavingRefillsAndNettingsItem', true);

    const next = (item: IRefillsAndNettings) => {
      this.setSignalState('flags', 'isSavingRefillsAndNettingsItem', false);
      this.action(new ServiceAction('edit-refills-and-nettings-item', item));
    };

    this.settlementRefillsAndNettingsController
      .editRefillsAndNettingsItem(item)
      .subscribe({ next: next, error: this.onError('error-edit-refills-and-nettings-item') });
  }

  public searchMerchant(value: string): Observable<SelectOption<IMerchantSearch>[]> {
    return this.merchantsController.searchMerchant(value).pipe(
      filter(Boolean),
      map((results: IMerchantSearch[]) => {
        return results.map(
          (merchant: IMerchantSearch) =>
            new SelectOption(merchant.name, merchant.name, { ...merchant }),
        );
      }),
      this.untilDestroyed(),
    );
  }

  public getMerchantCurrencies(merchantId: string): void {
    this.setSignalState('flags', 'isLoadingCurrencies', true);

    const next = (options: SelectOption[]) => {
      this.setSignalState('flags', 'isLoadingCurrencies', false);
      this.setSignalState('state', 'nettingMerchantCurrencyOptions', options);
      this.action(new ServiceAction('get-merchant-currencies', options));
    };

    this.merchantsController
      .getMerchantCurrencies(merchantId)
      .pipe(
        filter(Boolean),
        map((data: IMerchantCurrencies) => {
          return data.currencies.map((currency: TCurrency) => new SelectOption(currency, currency));
        }),
        this.untilDestroyed(),
      )
      .subscribe(next);
  }

  public getRefillsAndNettingsChannels(): Observable<SelectOption<IRefillsAndNettingsChannel>[]> {
    return this.settlementRefillsAndNettingsController.getRefillsAndNettingsChannels().pipe(
      filter(Boolean),
      map((channels: IRefillsAndNettingsChannel[]) => {
        return channels.map(
          (channel: IRefillsAndNettingsChannel) =>
            new SelectOption(channel.name, channel.name, { ...channel }),
        );
      }),
      this.untilDestroyed(),
    );
  }

  public setSelectedMerchantOption(option: SelectOption<IMerchantSearch>): void {
    this.setSignalState('state', 'selectedMerchantOption', option);
  }

  public setSelectedChannelOption(option: SelectOption<IRefillsAndNettingsChannel>): void {
    this.setSignalState('state', 'selectedChannelOption', option);
  }

  public destroy(): void {
    this.unsubscribe();
    this.resetSignalStates(['state', 'flags']);
    this.resetStreams(['formData$']);
  }
}
