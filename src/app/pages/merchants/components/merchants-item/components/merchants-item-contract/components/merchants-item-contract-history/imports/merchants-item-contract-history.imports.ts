import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

export const MerchantsItemContractHistoryImports: Type<unknown>[] = [
  DefaultValuePipe,
  DatePipe,
  TableComponent,
  NgTemplateOutlet,
];
