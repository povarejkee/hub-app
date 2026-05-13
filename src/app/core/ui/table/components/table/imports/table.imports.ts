import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyPaginatorModule as MatPaginatorModule } from '@angular/material/legacy-paginator';
import { MatLegacyTableModule as MatTableModule } from '@angular/material/legacy-table';
import { MatLegacyTooltipModule as MatTooltipModule } from '@angular/material/legacy-tooltip';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { IconBtnComponent } from '@core/modules/components/components/icon-btn/icon-btn.component';
import { LoaderContentComponent } from '@core/modules/components/components/loader-content/loader-content.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { PopupDirective } from '@core/ui/popup/directives/popup.directive';
import { TableCellContentSlice } from '@core/ui/table/directives/table-cell-content-slice.directive';
import { IconComponent as AssetsIconComponent } from '@noda-lib/assets/components';
import { CopyDirective } from '@noda-lib/utils/directives';
import {
  ConditionPipe,
  DefaultValuePipe,
  DefinedPipe,
  EqualPipe,
  MapPipe,
  NotDefinedPipe,
  NotEqualPipe,
  PickMapPipe,
} from '@noda-lib/utils/pipes';
import { TuiHintDirective } from '@taiga-ui/core';

import { TableColumnFilterComponent } from '../../table-column-filter/table-column-filter.component';
import { TableToggleColumnsComponent } from '../../table-toggle-columns/table-toggle-columns.component';
import { TableToggleColumnsResetComponent } from '../../table-toggle-columns-reset/table-toggle-columns-reset.component';

export const TableImports: Type<unknown>[] = [
  IconBtnComponent,
  CopyDirective,
  DefinedPipe,
  DefaultValuePipe,
  NotDefinedPipe,
  TableColumnFilterComponent,
  NotEqualPipe,
  EqualPipe,
  ConditionPipe,
  IconComponent,
  MatTooltipModule,
  BooleanPipe,
  TableToggleColumnsComponent,
  MatPaginatorModule,
  TableToggleColumnsResetComponent,
  LoaderContentComponent,
  MatTableModule,
  PickMapPipe,
  MapPipe,
  TableCellContentSlice,
  AsyncPipe,
  PopupDirective,
  LoaderDirective,
  NgTemplateOutlet,
  MatButtonModule,
  AssetsIconComponent,
  TuiHintDirective,
];
