import { Injectable } from '@angular/core';
import { TStepPayload } from '@core/types/view.types';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TOnlyActions,
} from '@noda-lib/utils/managers';
import { SettlementRefillsAndNettingsDb } from '@page/settlement/components/settlement-refills-and-nettings/db/settlement-refills-and-nettings.db';
import { SettlementRefillsAndNettingsViewState } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.view.state';
import {
  TRefillsAndNettingsFormMode,
  TRefillsAndNettingsStep,
  TRefillsAndNettingsValue,
  TRefillsAndNettingsViewActions,
} from '@page/settlement/components/settlement-refills-and-nettings/types/refills-and-nettings.types';

@Injectable()
export class SettlementRefillsAndNettingsViewService extends ExtendsFactory(
  State({
    db: SettlementRefillsAndNettingsDb,
    state: SettlementRefillsAndNettingsViewState,
  }),
  ServiceManager<TOnlyActions, TRefillsAndNettingsViewActions>(),
) {
  public setFormMode(mode: TRefillsAndNettingsFormMode): void {
    this.setState('state', 'formMode', mode);
  }

  public setFormType(type: TRefillsAndNettingsValue): void {
    this.setState('state', 'formType', type);
  }

  public changeStep(currentStep: TRefillsAndNettingsStep): void {
    const previousStep: TRefillsAndNettingsStep = this.getState('state', 'step');
    const stepPayload: TStepPayload<TRefillsAndNettingsStep> = { previousStep, currentStep };

    this.setState('state', 'step', currentStep);
    this.action(new ServiceAction('change-step', stepPayload));
  }
}
