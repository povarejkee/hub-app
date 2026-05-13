import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { FlagComponent } from '@core/modules/components/components/flag/flag.component';
import { MaskitoPipe } from '@maskito/angular';
import {
  AffixPipe,
  ConditionPipe,
  DefaultValuePipe,
  EqualPipe,
  MapPipe,
} from '@noda-lib/utils/pipes';
import { TuiTable } from '@taiga-ui/addon-table';

export const FinalReviewDataTableImports: Type<unknown>[] = [
  ...TuiTable,
  DefaultValuePipe,
  EqualPipe,
  FlagComponent,
  NgTemplateOutlet,
  ConditionPipe,
  MapPipe,
  AffixPipe,
  MaskitoPipe,
  DatePipe,
];
