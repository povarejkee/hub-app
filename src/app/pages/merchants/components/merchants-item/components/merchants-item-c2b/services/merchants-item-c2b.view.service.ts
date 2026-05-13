import { Injectable } from '@angular/core';
import { TStepPayload } from '@core/types/view.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TOnlyActions,
} from '@noda-lib/utils/managers';

import { MerchantsItemC2BDB } from '../db/merchants-item-c2b.db';
import { MerchantsItemC2BViewState } from '../states/merchants-item-c2b.view.state';
import {
  TMerchantsItemC2BViewAction,
  TMerchantsItemC2BViewStep,
} from '../types/merchants-item-c2b.types';

@Injectable()
export class MerchantsItemC2BViewService extends ExtendsFactory(
  State({
    state: MerchantsItemC2BViewState,
    db: MerchantsItemC2BDB,
  }),
  ServiceManager<TOnlyActions, TMerchantsItemC2BViewAction>(),
) {
  public changeStep(currentStep: TMerchantsItemC2BViewStep): void {
    const previousStep: TMerchantsItemC2BViewStep = this.getState('state', 'step');
    const stepPayload: TStepPayload = { previousStep, currentStep };

    this.setState('state', 'step', currentStep);
    this.action(new ServiceAction('change-step', stepPayload));
  }

  public destroy(): void {
    this.resetStates(['state']);
  }
}
