import { Injectable } from '@angular/core';
import { assign } from '@noda-lib/utils/handlers';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { AccountController } from '@store/modules/account/account.controller';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { IAccountBankStatementDocumentPutResponse } from '@store/modules/account/interfaces/IAccountBankStatementDocumentPutResponse';
import { AccountBankSettings } from '@store/modules/account/models/AccountBankSettings.model';
import { BehaviorSubject } from 'rxjs';

import {
  TCurrencySaveRequest,
  TCurrencyVerifyRequest,
} from '../shared/components/c2b-currency-forms/types/c2b-currency-forms.types';
import { AccountC2BDataFlags } from '../states/account-c2b.data.flags';
import { TAccountC2BDataActions } from '../types/account-c2b.types';

@Injectable()
export class AccountC2BDataService extends ExtendsFactory(
  State({
    flags: AccountC2BDataFlags,
  }),
  ServiceManager<TFullManagers, TAccountC2BDataActions, AccountC2BDataService>(),
) {
  public settings$: BehaviorSubject<IAccountBankSettings> = new BehaviorSubject(null);

  constructor(private accountController: AccountController) {
    super();
  }

  public getSettings(): void {
    this.setState('flags', 'isLoadingGetSettings', true);

    const next = (settings: IAccountBankSettings): void => {
      this.setState('flags', 'isLoadingGetSettings', false);
      this.emitToStream('settings$', settings);
      this.action(new ServiceAction('get-settings', settings));
    };

    this.accountController.getBankAccountSettings().pipe(this.untilDestroyed()).subscribe(next);
  }

  public saveSettlement(account: IAccountBank): void {
    this.setState('flags', 'isLoadingSaveSettlement', true);

    const next = (response: IAccountBankSettings): void => {
      const currentSettings: IAccountBankSettings = this.getStreamValue('settings$');
      const settings: IAccountBankSettings = assign(currentSettings, response);

      this.setState('flags', 'isLoadingSaveSettlement', false);
      this.emitToStream('settings$', settings);
      this.action(new ServiceAction('save-settlement', settings));
    };

    this.accountController
      .saveSettlement(account)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-save-settlement'));
  }

  public saveC2BAccounts(): TCurrencySaveRequest {
    return (accounts: IAccountBank[]) => this.accountController.saveC2BAccounts(accounts);
  }

  public veifyC2BAccounts(): TCurrencyVerifyRequest {
    return (accounts: IAccountBank[]) => this.accountController.verifyC2BAccounts(accounts);
  }

  public sendHelpC2BRequest(): void {
    this.setState('flags', 'isLoadingSendC2BRequest', true);

    const next = (): void => {
      const currentSettings: IAccountBankSettings = this.getStreamValue('settings$');

      const settings = new AccountBankSettings(currentSettings);
      settings.setState({ helpRequested: true, helpRequestedOn: new Date().toJSON() });

      this.emitToStream('settings$', settings);
      this.setState('flags', 'isLoadingSendC2BRequest', false);
      this.action(new ServiceAction('send-c2b-help-request', settings));
    };

    this.accountController.sendHelpC2BRequest().pipe(this.untilDestroyed()).subscribe(next);
  }

  public addBankStatementDocument(document: FormData): void {
    this.setState('flags', 'isSendingBankStatementDocument', true);

    const next = (response: IAccountBankStatementDocumentPutResponse): void => {
      const currentSettings: IAccountBankSettings = this.getStreamValue('settings$');
      const settings = new AccountBankSettings(currentSettings);

      settings.setBankStatement(response.document);
      this.emitToStream('settings$', settings);

      this.setState('flags', 'isSendingBankStatementDocument', false);
      this.action(new ServiceAction('add-bank-statement-document', response));
    };

    this.accountController
      .addBankStatementDocument(document)
      .pipe(this.untilDestroyed())
      .subscribe(next, this.onError('error-add-bank-statement-document'));
  }

  public destroy(): void {
    this.resetStates(['flags']);
    this.resetStreams(['settings$']);
    this.unsubscribe();
  }
}
