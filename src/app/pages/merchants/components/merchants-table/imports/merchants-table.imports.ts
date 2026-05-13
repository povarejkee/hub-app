import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { IconComponent } from '@core/modules/components/components/icon/icon.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { ValueDirective } from '@core/modules/directives/value.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { ConditionPipe, DefaultValuePipe, EqualPipe } from '@noda-lib/utils/pipes';

import { MerchantsTableAddMerchantComponent } from '../../merchants-table-add-merchant/merchants-table-add-merchant.component';

export const MerchantsTableImports: Type<unknown>[] = [
  ConditionPipe,
  IconComponent,
  EqualPipe,
  EnumPipe,
  MerchantsTableAddMerchantComponent,
  ShadowComponent,
  ButtonComponent,
  TableComponent,
  NgTemplateOutlet,
  DefaultValuePipe,
  ValueDirective,
];
