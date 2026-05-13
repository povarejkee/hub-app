import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { IconComponent } from '@noda-lib/assets/components';
import { CopyDirective } from '@noda-lib/utils/directives';
import { TuiHovered } from '@taiga-ui/cdk';
import { TuiHint } from '@taiga-ui/core';

export const CopyButtonImports: Type<unknown>[] = [
  AsyncPipe,
  CopyDirective,
  IconComponent,
  TuiHovered,
  ...TuiHint,
];
