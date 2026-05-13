import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { Type } from '@angular/core';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { FormatValuePipe } from '@core/modules/pipes/format-value.pipe';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';
import { TuiLink } from '@taiga-ui/core';

export const MerchantsItemDetailsAdminInfoImports: Type<unknown>[] = [
  BadgeComponent,
  DefaultValuePipe,
  EnumPipe,
  FormatValuePipe,
  IconComponent,
  NgTemplateOutlet,
  TitleCasePipe,
  TuiLink,
];
