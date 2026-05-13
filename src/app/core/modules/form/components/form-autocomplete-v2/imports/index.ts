import { Type } from '@angular/core';
import { MaskitoDirective } from '@maskito/angular';
import { AssetsFormModule } from '@noda-lib/assets/form';
import { MapPipe } from '@noda-lib/utils/pipes';
import { TuiDataList } from '@taiga-ui/core';
import { TuiDataListWrapperComponent, TuiFilterByInputPipe } from '@taiga-ui/kit';
import { TuiComboBoxModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const FormAutocompleteImports: Type<unknown>[] = [
  AssetsFormModule,
  MapPipe,
  TuiComboBoxModule,
  TuiDataListWrapperComponent,
  TuiFilterByInputPipe,
  TuiTextfieldControllerModule,
  ...TuiDataList,
  MaskitoDirective,
];
