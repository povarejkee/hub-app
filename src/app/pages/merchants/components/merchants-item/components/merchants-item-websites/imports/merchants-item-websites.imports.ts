import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { AutoHintDirective } from '@core/modules/directives/auto-hint.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { FormatValuePipe } from '@core/modules/pipes/format-value.pipe';
import { AddWebsiteFormComponent } from '@core/ui/add-website-form/components/add-website-form.component';
import { SiteDetailsComponent } from '@core/ui/site-details/site-details.component';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe, ExistPipe, MapPipe } from '@noda-lib/utils/pipes';
import { TuiHintDirective, TuiLink } from '@taiga-ui/core';

export const MerchantsItemWebsitesImports: Type<unknown>[] = [
  AddWebsiteFormComponent,
  AutoHintDirective,
  BadgeComponent,
  IconComponent,
  ExistPipe,
  DefaultValuePipe,
  FormatValuePipe,
  TableV2Component,
  EnumPipe,
  NgTemplateOutlet,
  MapPipe,
  ModalV2Component,
  SiteDetailsComponent,
  TuiHintDirective,
  TuiLink,
];
