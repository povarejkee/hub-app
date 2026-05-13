import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { LoaderDirective } from '@core/modules/directives/loader.directive';
import { FormAutocompleteCountryComponent } from '@core/modules/form/components/form-autocomplete-country/form-autocomplete-country.component';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete-v2/form-autocomplete.component';
import { ActionsBlockComponent } from '@core/ui/actions-block/actions-block.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { AssetsControlComponent, FormGroupErrorsStrategyPage } from '@noda-lib/assets/form';
import { FormDisabledDirective } from '@noda-lib/utils/form';
import { TuiLink } from '@taiga-ui/core';
import { TuiInputDateModule, TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';

import { AccountMerchantInfoComponent } from '../../account-merchant-info/account-merchant-info.component';

export const AccountCompanyImports: Type<unknown>[] = [
  AccountMerchantInfoComponent,
  ActionsBlockComponent,
  AssetsControlComponent,
  DeactivateDirective,
  FormAutocompleteComponent,
  FormAutocompleteCountryComponent,
  FormDisabledDirective,
  FormGroupErrorsStrategyPage,
  LoaderDirective,
  ReactiveFormsModule,
  TuiInputDateModule,
  TuiInputModule,
  TuiLink,
  TuiTextfieldControllerModule,
];
