import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { IAccountBankVerify } from '@store/modules/account/interfaces/IAccountBankVerify';

import { C2BCurrencyFormsDataFlags } from '../states/c2b-currency-forms.data.flags';
import {
  TC2BCurrencyFormsDataAction,
  TCurrencySaveRequest,
  TCurrencyVerifyRequest,
} from '../types/c2b-currency-forms.types';

@Injectable()
export class C2BCurrencyFormDataService extends ExtendsFactory(
  State({
    flags: C2BCurrencyFormsDataFlags,
  }),
  ServiceManager<TFullManagers, TC2BCurrencyFormsDataAction>(),
) {
  constructor() {
    super();
  }

  public verify(accounts: IAccountBank[], request$: TCurrencyVerifyRequest): void {
    this.setState('flags', 'isLoadingVerify', true);

    const next = (warningMessages: IAccountBankVerify[]) => {
      this.setState('flags', 'isLoadingVerify', false);
      this.action(new ServiceAction('verify', warningMessages));
    };

    request$(accounts)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-verify') });
  }

  public save(accounts: IAccountBank[], request$: TCurrencySaveRequest): void {
    this.setState('flags', 'isLoadingSave', true);

    const next = (response: IAccountBankSettings) => {
      this.setState('flags', 'isLoadingSave', false);
      this.action(new ServiceAction('save', response));
    };

    request$(accounts)
      .pipe(this.untilDestroyed())
      .subscribe({ next, error: this.onError('error-save') });
  }

  public destroy(): void {
    this.resetStates(['flags']);
    this.unsubscribe();
  }
}
