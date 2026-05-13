import { Type } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TuiHint } from '@taiga-ui/core';

import { SystemNavigationComponent } from '../../system-navigation/system-navigation.component';

export const SystemPageImports: Type<unknown>[] = [
  RouterOutlet,
  SystemNavigationComponent,
  ...TuiHint,
  RouterLink,
];
