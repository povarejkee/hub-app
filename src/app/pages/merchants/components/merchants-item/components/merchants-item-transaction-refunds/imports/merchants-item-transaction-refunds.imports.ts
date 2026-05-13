import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { TableComponent } from '@core/ui/table/components/table/table.component';

export const MerchantsItemTransactionRefundsImports: Type<unknown>[] = [
  EnumPipe,
  TableComponent,
  NgTemplateOutlet,
];
