import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { AssetsControlComponent, FormPlaceholderDirective } from '@noda-lib/assets/form';
import { DefaultValuePipe } from '@noda-lib/utils/pipes';
import { TuiTextfield } from '@taiga-ui/core';
import { TuiInputPhoneInternational } from '@taiga-ui/experimental';
import { TuiSortCountriesPipe } from '@taiga-ui/kit';

export const FormPhoneNumberImports: Type<unknown>[] = [
  FormPlaceholderDirective,
  TuiSortCountriesPipe,
  TuiInputPhoneInternational,
  ReactiveFormsModule,
  AssetsControlComponent,
  AsyncPipe,
  DefaultValuePipe,
  ...TuiTextfield,
];
