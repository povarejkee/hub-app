import {
  TRefillsAndNettingsValue,
  TRefillsAndNettingsFormMode,
  TRefillsAndNettingsStep,
} from '@page/settlement/components/settlement-refills-and-nettings/types/refills-and-nettings.types';

export class SettlementRefillsAndNettingsViewState {
  public formMode: TRefillsAndNettingsFormMode = null;
  public formType: TRefillsAndNettingsValue = 'refill';
  public step: TRefillsAndNettingsStep = 'table';
}
