import { Injectable } from '@angular/core';
import { TStepPayload } from '@core/types/view.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TOnlyActions,
} from '@noda-lib/utils/managers';

import { AccountC2BDB } from '../db/account-c2b.db';
import { AccountC2BViewFlags } from '../states/account-c2b.view.flags';
import { AccountC2BViewState } from '../states/account-c2b.view.state';
import { TAccountC2BStep, TAccountC2BViewActions } from '../types/account-c2b.types';

@Injectable()
export class AccountC2BViewService extends ExtendsFactory(
  State({
    state: AccountC2BViewState,
    flags: AccountC2BViewFlags,
    db: AccountC2BDB,
  }),
  ServiceManager<TOnlyActions, TAccountC2BViewActions, AccountC2BViewService>(),
) {
  public changeStep(currentStep: TAccountC2BStep): void {
    const previousStep: TAccountC2BStep = this.getState('state', 'step');
    const stepPayload: TStepPayload = { previousStep, currentStep };

    this.setState('state', 'step', currentStep);
    this.action(new ServiceAction('change-step', stepPayload));
  }

  public destroy(): void {
    this.resetStates(['state']);
  }
}
