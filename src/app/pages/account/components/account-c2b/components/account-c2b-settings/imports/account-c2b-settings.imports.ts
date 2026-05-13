import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { EqualPipe, NotEqualPipe } from '@noda-lib/utils/pipes';

import { C2BHeaderComponent } from '../../../shared/components/c2b-header/c2b-header.component';
import { C2BSettingsOptionsComponent } from '../../../shared/components/c2b-settings-options/c2b-settings-options.component';
import { AccountC2BChangeRequestComponent } from '../../account-c2b-change-request/account-c2b-change-request.component';
import { AccountC2BNotificationComponent } from '../../account-c2b-notification/account-c2b-notification.component';

export const AccountC2BSettingsImports: Type<unknown>[] = [
  AccountC2BChangeRequestComponent,
  ButtonComponent,
  NotEqualPipe,
  C2BSettingsOptionsComponent,
  C2BHeaderComponent,
  AccountC2BNotificationComponent,
  EqualPipe,
];
