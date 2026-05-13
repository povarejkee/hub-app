import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ValueFormatter } from '@core/classes/ValueFormatter';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { AccountController } from '@store/modules/account/account.controller';
import { IAccountBankCurrencies } from '@store/modules/account/interfaces/IAccountBankSettings';
import {
  ICreateShortLink,
  ICreateShortLinkFormatted,
  IShortLinksItem,
} from '@store/modules/short-links/interfaces/IShortLinks';
import { ShortLinksController } from '@store/modules/short-links/short-links.controller';
import { TCurrency } from '@store/types/store.types';
import { BehaviorSubject, filter, map, tap } from 'rxjs';

import { ShortLinksDataFlags } from '../states/short-links.data.flags';
import { ShortLinksDataState } from '../states/short-links.data.state';
import { TShortLinkAction } from '../types/short-links.types';

@Injectable()
export class ShortLinksDataService extends ExtendsFactory(
  State({
    flags: ShortLinksDataFlags,
    state: ShortLinksDataState,
  }),
  ServiceManager<TFullManagers, TShortLinkAction, ShortLinksDataService>(),
) {
  public shortLinkDetails$: BehaviorSubject<IShortLinksItem> = new BehaviorSubject<IShortLinksItem>(
    null,
  );

  constructor(
    private shortLinkController: ShortLinksController,
    private accountController: AccountController,
  ) {
    super();
  }

  private parseShortLink(data: ICreateShortLinkFormatted): ICreateShortLink {
    const updatedShortLink: ICreateShortLink = {
      ...data,
      amount: ValueFormatter.parseNumber(data.amount),
    };

    return updatedShortLink;
  }

  public getShortLinks(): TableRowsRequest$<IShortLinksItem> {
    this.setState('flags', 'isLinksLoading', true);

    return (query: IPage) => {
      return this.shortLinkController.getShortLinks(query).pipe(
        tap(({ totalItems }: IPaginationData<IShortLinksItem>) => {
          this.setState('state', 'totalItems', totalItems);
          this.setState('flags', 'isLinksLoading', false);
        }),
        this.untilDestroyed(),
      );
    };
  }

  public createShortLink(data: ICreateShortLinkFormatted): void {
    this.setState('flags', 'isLinkCreating', true);

    const parsedShortLink: ICreateShortLink = this.parseShortLink(data);

    const next = (response: IShortLinksItem): void => {
      this.setState('flags', 'isLinkCreating', false);
      this.action(new ServiceAction('create-link', response));
    };

    const error = (e: HttpErrorResponse): void => {
      this.setState('flags', 'isLinkCreating', false);
      this.onError('error-create-link')(e);
    };

    this.shortLinkController
      .postShortLinks(parsedShortLink)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error });
  }

  public getDetailsShortLinkByID(id: string, merchantId: string): void {
    this.setState('flags', 'isLoadingLinkByID', true);

    const next = (data: IShortLinksItem): void => {
      this.setState('flags', 'isLoadingLinkByID', false);
      this.emitToStream('shortLinkDetails$', data);
      this.action(new ServiceAction('get-link-details', data));
    };

    this.shortLinkController
      .getShortLinkByID(id, merchantId)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-get-link') });
  }

  public deactivateShortLink(id: string, merchantId: string): void {
    const next = (): void => {
      const shortLinkDetails: IShortLinksItem = this.shortLinkDetails$.getValue();

      this.shortLinkDetails$.next({
        ...shortLinkDetails,
        isActive: false,
      });

      this.action(new ServiceAction('deactivate-link', this.shortLinkDetails$.getValue()));
    };

    this.shortLinkController
      .putShortLinkByID(id, { isActive: false, merchantId })
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-delete-link') });
  }

  public getMerchantCurrencies(): void {
    const cur: TCurrency[] = this.getState('state', 'merchantCurrencyOptions');

    if (!cur?.length) {
      this.setState('flags', 'isLoadingCurrencies', true);

      const next = (options: TCurrency[]): void => {
        this.setState('flags', 'isLoadingCurrencies', false);
        this.setState('state', 'merchantCurrencyOptions', options);
        this.action(new ServiceAction('get-currencies', options));
      };

      this.accountController
        .getBankAccountCurrency()
        .pipe(
          filter(Boolean),
          map((response: IAccountBankCurrencies) => {
            const { currencies }: IAccountBankCurrencies = response;

            return currencies || [];
          }),
          this.untilDestroyed(),
        )
        .subscribe(next);
    }
  }

  public resetDetails(): void {
    this.emitToStream('shortLinkDetails$', null);
  }

  public destroy(): void {
    this.resetStreams(['shortLinkDetails$']);
    this.resetStates(['flags']);
  }
}
