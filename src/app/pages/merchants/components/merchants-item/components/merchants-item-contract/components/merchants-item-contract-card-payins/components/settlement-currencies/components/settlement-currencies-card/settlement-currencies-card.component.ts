import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { TSettlementCurrency } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { SettlementCurrenciesCardImports } from './imports';

@Component({
  selector: 'ng-settlement-currencies-card',
  templateUrl: './settlement-currencies-card.component.html',
  styleUrls: ['./settlement-currencies-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: SettlementCurrenciesCardImports,
})
export class SettlementCurrenciesCardComponent {
  protected settlementCurrency: InputSignal<TSettlementCurrency> = input.required();
  protected editable: InputSignal<boolean> = input(true);
  protected index: InputSignal<number> = input.required();

  protected readonly edit: OutputEmitterRef<number> = output();
  protected readonly delete: OutputEmitterRef<number> = output();
}
