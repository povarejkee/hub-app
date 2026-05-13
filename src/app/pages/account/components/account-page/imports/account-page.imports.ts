import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavTabsComponent } from '@core/modules/components/components/nav-tabs/nav-tabs.component';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { BooleanPipe } from '@core/modules/pipes/boolean.pipe';
import { EnumPipe } from '@core/modules/pipes/enum.pipe';
import { BadgeComponent } from '@noda-lib/assets/components';
import { IncludesPipe } from '@noda-lib/utils/pipes';

export const AccountPageImports: Type<unknown>[] = [
  RouterOutlet,
  BooleanPipe,
  AsyncPipe,
  NavTabsComponent,
  LoaderDirective,
  BadgeComponent,
  EnumPipe,
  IncludesPipe,
];
