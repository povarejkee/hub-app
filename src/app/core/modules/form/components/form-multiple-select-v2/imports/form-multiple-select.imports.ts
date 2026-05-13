import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MapPipe } from '@noda-lib/utils/pipes';
import { TuiMultiSelectModule } from '@taiga-ui/legacy';

export const FormMultipleSelectImports: Type<unknown>[] = [
  FormsModule,
  MapPipe,
  TuiMultiSelectModule,
];
