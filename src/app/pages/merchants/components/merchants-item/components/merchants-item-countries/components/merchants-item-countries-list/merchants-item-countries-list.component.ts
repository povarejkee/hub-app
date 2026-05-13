import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';

import { TMerchantsItemCountriesType } from '../../types/merchants-item-countries.types';
import { MerchantsItemCountriesListImports } from './imports/merchants-item-countries-list.imports';

@Component({
  selector: 'ng-merchants-item-countries-list',
  templateUrl: './merchants-item-countries-list.component.html',
  styleUrls: ['./merchants-item-countries-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: MerchantsItemCountriesListImports,
})
export class MerchantsItemCountriesListComponent {
  @Input() public countries: ICountry[];
  @Input() public type: TMerchantsItemCountriesType;
  @Input() public emptyMessage: string;

  @Output('selectCountry') private _select = new EventEmitter<ICountry>();

  public select(country: ICountry): void {
    this._select.emit(country);
  }
}
