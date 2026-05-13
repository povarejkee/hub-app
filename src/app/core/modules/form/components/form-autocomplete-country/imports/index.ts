import { Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FlagComponent } from '@core/modules/components/components/flag/flag.component';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { MapPipe } from '@noda-lib/utils/pipes';

export const FormAutocompleteCountryImports: Type<unknown>[] = [
  FlagComponent,
  FormAutocompleteComponent,
  FormsModule,
  MapPipe,
];
