import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import {
  TCurrencySaveRequest,
  TCurrencyVerifyRequest,
} from '@page/account/components/account-c2b/shared/components/c2b-currency-forms/types/c2b-currency-forms.types';
import { AccountController } from '@store/modules/account/account.controller';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { AccountBankSettings } from '@store/modules/account/models/AccountBankSettings.model';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchantBankAccountC2BPutBody } from '@store/modules/merchants/interfaces/IMerchantBankAccountC2bPutBody';
import { IMerchantBankAccountUseNodaPostBody } from '@store/modules/merchants/interfaces/IMerchantBankAccountUseNodaPostBody';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { BehaviorSubject } from 'rxjs';

import { MerchantsItemC2BDataFlags } from '../states/merchants-item-c2b.data.flags';
import { TMerchantsItemC2BDataAction } from '../types/merchants-item-c2b.types';

@Injectable()
export class MerchantsItemC2BDataService extends ExtendsFactory(
  State({
    flags: MerchantsItemC2BDataFlags,
  }),
  ServiceManager<TFullManagers, TMerchantsItemC2BDataAction, MerchantsItemC2BDataService>(),
) {
  public settings$: BehaviorSubject<IAccountBankSettings> = new BehaviorSubject(null);

  constructor(
    private merchantsController: MerchantsController,
    private accountController: AccountController,
  ) {
    super();
  }

  public getSettings(merchantId: string): void {
    this.setState('flags', 'isLoadingSettings', true);

    const next = (settings: IAccountBankSettings) => {
      this.setState('flags', 'isLoadingSettings', false);
      this.emitToStream('settings$', settings);
      this.action(new ServiceAction('get-settings', settings));
    };

    this.merchantsController
      .getBankAccountSettings(merchantId)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public useNodaAccount(merchantId: string, body: IMerchantBankAccountUseNodaPostBody): void {
    this.setState('flags', 'isLoadingUseNodaAccount', true);

    const next = (response: IAccountBankSettings) => {
      const settings: IAccountBankSettings = new AccountBankSettings(response);

      this.emitToStream('settings$', settings);
      this.setState('flags', 'isLoadingUseNodaAccount', false);
      this.action(new ServiceAction('use-noda-account', response));
    };

    this.merchantsController
      .saveUseNodaAccount(merchantId, body)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public saveNodaAccount(merchantId: string, candidate: IAccountBank): void {
    this.setState('flags', 'isLoadingSaveNodaAccount', true);

    const next = (response: IAccountBankSettings) => {
      const settings: IAccountBankSettings = new AccountBankSettings(response);

      this.emitToStream('settings$', settings);
      this.setState('flags', 'isLoadingSaveNodaAccount', false);
      this.action(new ServiceAction('save-noda-account', response));
    };

    this.merchantsController
      .saveSettlement(merchantId, candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next: next, error: this.onError('error-save-noda-account') });
  }

  public saveMerchant(merchantId: string, body: IMerchantBankAccountC2BPutBody): void {
    this.setState('flags', 'isLoadingSaveMerchant', true);

    const next = (response: IAccountBankSettings) => {
      const settings: IAccountBankSettings = new AccountBankSettings(response);

      this.emitToStream('settings$', settings);
      this.setState('flags', 'isLoadingSaveMerchant', false);
      this.action(new ServiceAction('save-merchant', response));
    };

    this.merchantsController
      .saveC2BAccounts(merchantId, body)
      .pipe(this.untilDestroyed())
      .subscribe({ next: next, error: this.onError('error-save-merchant') });
  }

  public verifyC2BAccounts(): TCurrencyVerifyRequest {
    return (accounts: IAccountBank[]) => this.accountController.verifyC2BAccounts(accounts);
  }

  public saveC2BAccounts(merchantId: string): TCurrencySaveRequest {
    return (accounts: IAccountBank[]) =>
      this.merchantsController.saveC2BAccounts(merchantId, {
        accounts,
        createdByNoda: false,
      });
  }

  public setDocumentStatus(
    merchantId: string,
    documentId: string,
    candidate: IMerchantSetDocumentStatus,
  ): void {
    this.setState('flags', 'isSendingBankStatementStatus', true);

    const next = () => {
      this.setState('flags', 'isSendingBankStatementStatus', false);

      const currentSettings = this.settings$.getValue();
      const settings = new AccountBankSettings(currentSettings);
      settings.setBankStatement({ status: candidate.status });
      this.emitToStream('settings$', settings);

      this.action(new ServiceAction('set-document-status', candidate.status));
    };

    this.merchantsController
      .setMerchantDocumentStatus(merchantId, documentId, candidate)
      .pipe(this.untilDestroyed())
      .subscribe({ next: next, error: this.onError('error-set-document-status') });
  }

  public editDocument(
    merchantId: string,
    documentId: string,
    document: IMerchantsSaveDocument,
  ): void {
    this.setState('flags', 'isEditingBankStatementDocument', true);

    const next = (document: IDocument) => {
      this.setState('flags', 'isEditingBankStatementDocument', false);

      const currentSettings = this.getStreamValue('settings$');
      const settings = new AccountBankSettings(currentSettings);
      settings.setBankStatement(document);

      this.action(new ServiceAction('edit-document', document));
    };

    this.merchantsController
      .editMerchantDocument(merchantId, documentId, document)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public destroy(): void {
    this.resetStreams(['settings$']);
    this.resetStates(['flags']);
  }
}
