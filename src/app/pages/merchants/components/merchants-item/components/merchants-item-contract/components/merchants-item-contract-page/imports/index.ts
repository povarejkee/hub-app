import { Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavTabsComponent } from '@core/modules/components/components/nav-tabs/nav-tabs.component';
import { IconComponent, LoaderComponent } from '@noda-lib/assets/components';
import { TuiButton } from '@taiga-ui/core';

export const MerchantsItemContractPageImports: Type<unknown>[] = [
  IconComponent,
  LoaderComponent,
  NavTabsComponent,
  RouterOutlet,
  TuiButton,
];
