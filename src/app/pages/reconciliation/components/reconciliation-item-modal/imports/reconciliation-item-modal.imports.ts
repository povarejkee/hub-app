import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';

import { ReconciliationItemDataToMatchComponent } from '../../reconciliation-item-data-to-match/reconciliation-item-data-to-match.component';
import { ReconciliationItemMainFormComponent } from '../../reconciliation-item-main-form/reconciliation-item-main-form.component';

export const ReconciliationItemModalImports: Type<unknown>[] = [
  ButtonComponent,
  ReconciliationItemDataToMatchComponent,
  ReconciliationItemMainFormComponent,
  IconComponent,
  AsyncPipe,
  LoaderDirective,
  MatTooltipModule,
  MatButtonModule,
];
