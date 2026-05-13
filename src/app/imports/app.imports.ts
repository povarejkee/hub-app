import { Type } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AssetsRootModule } from '@noda-lib/assets/root';

export const AppImports: Type<unknown>[] = [
  AssetsRootModule,
  RouterOutlet,
];
