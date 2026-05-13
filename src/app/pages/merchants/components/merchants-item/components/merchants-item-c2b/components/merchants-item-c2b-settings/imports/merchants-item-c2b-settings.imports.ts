import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { C2BHeaderComponent } from '@page/account/components/account-c2b/shared/components/c2b-header/c2b-header.component';
import { C2BSettingsOptionsComponent } from '@page/account/components/account-c2b/shared/components/c2b-settings-options/c2b-settings-options.component';

import { MerchantsItemC2BNotificationComponent } from '../../merchants-item-c2b-notification/merchants-item-c2b-notification.component';

export const MerchantsItemC2BSettingsImports: Type<unknown>[] = [
  ButtonComponent,
  C2BSettingsOptionsComponent,
  C2BHeaderComponent,
  MerchantsItemC2BNotificationComponent,
];
