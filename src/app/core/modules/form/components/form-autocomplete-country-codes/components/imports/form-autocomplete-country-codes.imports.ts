import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FlagComponent } from '@core/modules/components/components/flag/flag.component';
import { MaskitoDirective } from '@maskito/angular';
import { AssetsControlComponent, AssetsFormModule } from '@noda-lib/assets/form';
import { TuiFilterByInputPipe } from '@taiga-ui/kit';
import { TuiComboBoxModule, TuiSelectModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

export const FormAutocompleteCountryCodesImports: Type<unknown>[] = [
  FlagComponent,
  ReactiveFormsModule,
  AssetsFormModule,
  TuiFilterByInputPipe,
  TuiComboBoxModule,
  TuiSelectModule,
  TuiTextfieldControllerModule,
  AsyncPipe,
  AssetsControlComponent,
  MaskitoDirective,
];
