import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { HideForRolesDirective } from '@core/ui/roles/directives/hide-for-roles.directive';
import { BadgeComponent } from '@noda-lib/assets/components';
import { ConditionPipe } from '@noda-lib/utils/pipes';

import { MerchantsItemDetailsStatusSwitchComponent } from '../../merchants-item-details-status-switch/merchants-item-details-status-switch.component';

export const MerchantsItemDetailsConditionImports: Type<unknown>[] = [
  BadgeComponent,
  ConditionPipe,
  EnumPipe,
  HideForRolesDirective,
  MerchantsItemDetailsStatusSwitchComponent,
];
