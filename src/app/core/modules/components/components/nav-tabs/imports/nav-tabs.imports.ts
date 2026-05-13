import { Type } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TuiItem } from '@taiga-ui/cdk/directives/item';
import { TuiTab, TuiTabsWithMore } from '@taiga-ui/kit';

export const NavTabsImports: Type<unknown>[] = [
  RouterLink,
  RouterLinkActive,
  TuiTab,
  TuiTabsWithMore,
  TuiItem,
];
