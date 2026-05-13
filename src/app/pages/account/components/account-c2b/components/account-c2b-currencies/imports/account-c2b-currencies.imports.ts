import { Type } from '@angular/core';
import { BackComponent } from '@core/modules/components/components/back/back.component';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';

import { C2BCurrencyFormsComponent } from '../../../shared/components/c2b-currency-forms/c2b-currency-forms.component';
import { C2BHeaderComponent } from '../../../shared/components/c2b-header/c2b-header.component';

export const AccountC2BCurrenciesImports: Type<unknown>[] = [
  C2BCurrencyFormsComponent,
  C2BHeaderComponent,
  BackComponent,
  DeactivateDirective,
];
