import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { StatusComponent } from '@core/modules/components/components/status/status.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { HideForRolesDirective } from '@core/ui/roles/directives/hide-for-roles.directive';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe, EqualPipe } from '@noda-lib/utils/pipes';

export const SettlementRefillsAndNettingsTableImports: Type<unknown>[] = [
  IconComponent,
  EnumPipe,
  EqualPipe,
  StatusComponent,
  DefaultValuePipe,
  MatTooltipModule,
  ButtonComponent,
  TableComponent,
  HideForRolesDirective,
  NgTemplateOutlet,
];
