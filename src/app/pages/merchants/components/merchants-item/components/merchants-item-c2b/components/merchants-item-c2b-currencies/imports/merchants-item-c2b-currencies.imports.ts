import { Type } from '@angular/core';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';
import { C2BCurrencyFormsComponent } from '@page/account/components/account-c2b/shared/components/c2b-currency-forms/c2b-currency-forms.component';

export const MerchantsItemC2BCurrenciesImports: Type<unknown>[] = [
  C2BCurrencyFormsComponent,
  EqualPipe,
  ConditionPipe,
];
