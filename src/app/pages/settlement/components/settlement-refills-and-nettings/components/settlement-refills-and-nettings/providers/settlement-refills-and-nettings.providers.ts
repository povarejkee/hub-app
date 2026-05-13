import { Provider } from '@angular/core';

import { SettlementRefillsAndNettingsDataService } from '../../../services/settlement-refills-and-nettings.data.service';
import { SettlementRefillsAndNettingsViewService } from '../../../services/settlement-refills-and-nettings.view.service';

export const SettlementRefillsAndNettingsProviders: Provider[] = [
  SettlementRefillsAndNettingsDataService,
  SettlementRefillsAndNettingsViewService,
];
