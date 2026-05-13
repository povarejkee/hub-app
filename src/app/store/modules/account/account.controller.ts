import { Injectable } from '@angular/core';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { IManager } from '../managers/interfaces/IManager';
import { IMerchant } from '../merchants/interfaces/IMerchant';
import { AccountApiService } from './account.api.service';
import {
  IAccountBank,
  IAccountBankCurrencies,
  IAccountBankSettings,
} from './interfaces/IAccountBankSettings';
import { IAccountBankStatementDocumentPutResponse } from './interfaces/IAccountBankStatementDocumentPutResponse';
import { IAccountBankVerify } from './interfaces/IAccountBankVerify';
import { IWebhookSettings } from './interfaces/IWebhookSettings';
import { AccountControllerFlags } from './states/account.controller.flags';

@Injectable()
export class AccountController extends ExtendsFactory(State({ flags: AccountControllerFlags })) {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(private accountService: AccountApiService) {
    super();
  }

  public getAccountMerchant(): Observable<IMerchant> {
    return this.accountService.getAccountMerchant().pipe(
      tap((merchantResponse: IMerchant) => {
        const merchant: IMerchant = this.rootStore.store.get('accountMerchant');
        const accountMerchant: IMerchant = { ...merchant, ...merchantResponse };

        this.rootStore.store.patch({ accountMerchant });
      }),
    );
  }

  public editAccountMerchant(candidate: Partial<IMerchant>): Observable<IMerchant> {
    return this.accountService.editMerchant(candidate).pipe(
      tap((accountMerchant: IMerchant) => {
        this.rootStore.store.patch({ accountMerchant });
      }),
    );
  }

  public getManager(): Observable<IManager> {
    return this.accountService.getManager();
  }

  public getBankAccountSettings(): Observable<IAccountBankSettings> {
    return this.accountService.getBankAccountSettings();
  }

  public getBankAccountCurrency(): Observable<IAccountBankCurrencies> {
    return this.accountService.getBankAccountCurrency();
  }

  public sendHelpC2BRequest(): Observable<void> {
    return this.accountService.sendHelpC2BRequest();
  }

  public verifyC2BAccounts(accounts: IAccountBank[]): Observable<IAccountBankVerify[]> {
    return this.accountService.verifyC2BAccounts(accounts);
  }

  public saveC2BAccounts(accounts: IAccountBank[]): Observable<IAccountBankSettings> {
    return this.accountService.saveC2BAccounts(accounts);
  }

  public saveSettlement(account: IAccountBank): Observable<IAccountBankSettings> {
    return this.accountService.saveSettlement(account);
  }

  public addBankStatementDocument(
    document: FormData,
  ): Observable<IAccountBankStatementDocumentPutResponse> {
    return this.accountService.addBankStatementDocument(document);
  }

  public getWebhookSettings(): Observable<IWebhookSettings> {
    return this.accountService.getWebhookSettings();
  }

  public saveWebhookSettings(settings: IWebhookSettings): Observable<IWebhookSettings> {
    return this.accountService.saveWebhookSettings(settings);
  }
}
