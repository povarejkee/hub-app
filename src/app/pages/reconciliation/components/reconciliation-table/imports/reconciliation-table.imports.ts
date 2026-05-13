import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

import { ReconciliationItemModalComponent } from '../../reconciliation-item-modal/reconciliation-item-modal.component';

export const ReconciliationTableImports: Type<unknown>[] = [
  ReconciliationItemModalComponent,
  ShadowComponent,
  EnumPipe,
  DefaultValuePipe,
  TableComponent,
  NgTemplateOutlet,
];
