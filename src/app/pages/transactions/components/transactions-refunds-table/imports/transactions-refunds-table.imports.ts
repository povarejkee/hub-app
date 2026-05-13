import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';

export const TransactionsRefundsTableImports: Type<unknown>[] = [
  EnumPipe,
  DefaultValuePipe,
  TableComponent,
  NgTemplateOutlet,
  MatButtonModule,
];
