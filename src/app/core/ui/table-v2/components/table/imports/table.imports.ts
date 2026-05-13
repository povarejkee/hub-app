import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { CopyButtonComponent } from '@core/modules/components/components/copy-button/copy-button.component';
import { InfiniteScrollDirective } from '@core/modules/directives/infinite-scroll.directive';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { IconComponent } from '@noda-lib/assets/components';
import {
  ConditionPipe,
  DefaultValuePipe,
  DefinedPipe,
  EqualPipe,
  NotDefinedPipe,
  TypeParser,
} from '@noda-lib/utils/pipes';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TuiButton, TuiHintDirective } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';

import { TableLoaderComponent } from '../../table-loader/table-loader.component';

export const TableComponentImports: Type<unknown>[] = [
  NgxDatatableModule,
  CopyButtonComponent,
  DefaultValuePipe,
  NotDefinedPipe,
  DefinedPipe,
  TypeParser,
  AsyncPipe,
  NgTemplateOutlet,
  LoaderDirective,
  TuiButton,
  TuiButtonLoading,
  IconComponent,
  TableLoaderComponent,
  ConditionPipe,
  InfiniteScrollDirective,
  EqualPipe,
  TuiHintDirective,
];
