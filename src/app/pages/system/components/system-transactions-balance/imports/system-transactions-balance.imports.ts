import { AsyncPipe } from '@angular/common';
import { Type } from '@angular/core';
import { CurrencySymbolPipe, MapPipe } from '@noda-lib/utils/pipes';

export const SystemTransactionsBalanceImports: Type<unknown>[] = [
  CurrencySymbolPipe,
  MapPipe,
  AsyncPipe,
];
