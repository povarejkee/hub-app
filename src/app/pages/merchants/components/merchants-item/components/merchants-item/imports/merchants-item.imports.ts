import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from '@core/modules/components/components/button/button.component';
import { NavTabsComponent } from '@core/modules/components/components/nav-tabs/nav-tabs.component';
import { ShadowComponent } from '@core/modules/components/components/shadow/shadow.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { HideForRolesDirective } from '@core/ui/roles/directives/hide-for-roles.directive';
import { BadgeComponent } from '@noda-lib/assets/components';
import { MapPipe } from '@noda-lib/utils/pipes';

import { MerchantsItemDeclineComponent } from '../../merchants-item-decline/merchants-item-decline.component';
import { MerchantsItemEditComponent } from '../../merchants-item-edit/merchants-item-edit.component';

export const MerchantsItemImports: Type<unknown>[] = [
  MerchantsItemEditComponent,
  BooleanPipe,
  MatButtonModule,
  ShadowComponent,
  MerchantsItemDeclineComponent,
  ButtonComponent,
  RouterOutlet,
  NavTabsComponent,
  NgTemplateOutlet,
  LoaderDirective,
  HideForRolesDirective,
  BadgeComponent,
  MapPipe,
];
