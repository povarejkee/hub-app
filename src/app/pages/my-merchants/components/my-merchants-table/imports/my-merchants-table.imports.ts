import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { PopupDirective } from '@core/ui/popup/directives/popup.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';

import { MyMerchantsInviteComponent } from '../../my-merchants-invite/my-merchants-invite.component';

export const MyMerchantsTableImports: Type<unknown>[] = [
  MyMerchantsInviteComponent,
  ShadowComponent,
  PopupDirective,
  ButtonComponent,
  TableComponent,
  AsyncPipe,
];
