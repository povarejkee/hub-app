import { NgTemplateOutlet } from '@angular/common';
import { Type } from '@angular/core';
import { AssetsFormModule } from '@noda-lib/assets/form';
import { TuiSwitch } from '@taiga-ui/kit';

export const FormCheckboxGroupImports: Type<unknown>[] = [
  AssetsFormModule,
  NgTemplateOutlet,
  TuiSwitch,
];
