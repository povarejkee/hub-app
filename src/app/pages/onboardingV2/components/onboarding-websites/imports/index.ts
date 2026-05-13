import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { NoLeadingSpaceDirective } from '@core/modules/directives/no-leading-space.directive';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { FormatValuePipe } from '@core/modules/pipes/format-value.pipe';
import { AddWebsiteFormComponent } from '@core/ui/add-website-form/components/add-website-form.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { SiteDetailsComponent } from '@core/ui/site-details/site-details.component';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { BadgeComponent, IconComponent } from '@noda-lib/assets/components';
import { DefaultValuePipe, ExistPipe, NotExistPipe } from '@noda-lib/utils/pipes';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TuiButton, TuiHintDirective, TuiLink } from '@taiga-ui/core';
import { TuiButtonLoading } from '@taiga-ui/kit';

export const OnboardingWebsitesComponentImports: Type<unknown>[] = [
  AsyncPipe,
  EnumPipe,
  DefaultValuePipe,
  NgTemplateOutlet,
  IconComponent,
  NgxDatatableModule,
  BadgeComponent,
  TableV2Component,
  FormatValuePipe,
  AddWebsiteFormComponent,
  ExistPipe,
  ModalV2Component,
  SiteDetailsComponent,
  TuiHintDirective,
  NotExistPipe,
  TuiButton,
  TuiLink,
  RouterLink,
  NoLeadingSpaceDirective,
  TuiButtonLoading,
  DeactivateDirective,
];
