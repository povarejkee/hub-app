import { Type } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { IconComponent } from '@noda-lib/assets/components';
import { AssetsControlComponent } from '@noda-lib/assets/form';
import { ConditionPipe, EqualPipe } from '@noda-lib/utils/pipes';
import { TuiButton } from '@taiga-ui/core';

import { SettlementCurrencyFormComponent } from '../../settlement-currency-form/settlement-currency-form.component';
import { SettlementCurrenciesCardComponent } from '../components/settlement-currencies-card/settlement-currencies-card.component';

export const SettlementCurrenciesImports: Type<unknown>[] = [
  AssetsControlComponent,
  IconComponent,
  TuiButton,
  ModalV2Component,
  SettlementCurrencyFormComponent,
  ReactiveFormsModule,
  EqualPipe,
  ConditionPipe,
  SettlementCurrenciesCardComponent,
];
