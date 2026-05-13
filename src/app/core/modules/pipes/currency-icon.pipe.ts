import { Pipe, PipeTransform } from '@angular/core';

const CURRENCY_SYMBOL_MAP: Record<string, string> = {
  EUR: 'euro',
  GBP: 'currency_pound',
  CAD: 'cad',
  BRL: 'brl',
  BGN: 'bgn',
  RON: 'ron',
};

@Pipe({
  name: 'currencyIcon',
})
export class CurrencyIconPipe implements PipeTransform {
  transform(value: string): string {
    return CURRENCY_SYMBOL_MAP[value.toUpperCase()] || value.toLocaleLowerCase();
  }
}
