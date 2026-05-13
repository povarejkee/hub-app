import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';

import { SettlementRefillsAndNettingsFormComponent } from '../../settlement-refills-and-nettings-form/settlement-refills-and-nettings-form.component';
import { SettlementRefillsAndNettingsTableComponent } from '../../settlement-refills-and-nettings-table/settlement-refills-and-nettings-table.component';

export const SettlementRefillsAndNettingsImports: Type<unknown>[] = [
  SettlementRefillsAndNettingsFormComponent,
  SettlementRefillsAndNettingsTableComponent,
  NgTemplateOutlet,
];
