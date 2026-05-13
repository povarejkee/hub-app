import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';

import { TMerchantsItemCountriesType } from '../../types/merchants-item-countries.types';
import { MerchantsItemCountryImports } from './imports/merchants-item-country.imports';

@Component({
  selector: 'ng-merchants-item-country',
  templateUrl: './merchants-item-country.component.html',
  styleUrls: ['./merchants-item-country.component.scss'],
  imports: MerchantsItemCountryImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemCountryComponent {
  public country: InputSignal<ICountry> = input<ICountry>();
  public type: InputSignal<TMerchantsItemCountriesType> = input<TMerchantsItemCountriesType>();

  public select: OutputEmitterRef<ICountry> = output();
}
