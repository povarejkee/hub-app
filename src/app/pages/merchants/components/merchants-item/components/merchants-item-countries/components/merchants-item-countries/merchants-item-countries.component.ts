import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Cache, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { Observable } from 'rxjs';

import { MerchantsItemCountriesDataService } from '../../services/merchants-item-countries.data.service';
import { MerchantsItemCountriesViewService } from '../../services/merchants-item-countries.view.service';
import { MerchantsItemCountriesDataFlags } from '../../states/merchants-item-countries.data.flags';
import { MerchantsItemCountriesViewFlags } from '../../states/merchants-item-countries.view.flags';
import {
  TMerchantCountriesMap,
  TMerchantsItemCountriesDataActions,
  TMerchantsItemCountriesType,
  TMerchantsItemViewCountries,
} from '../../types/merchants-item-countries.types';
import { MerchantsItemCountriesImports } from './imports/merchants-item-countries.imports';
import { MerchantsItemCountriesProviders } from './providers/merchants-item-countries.providers';

@UntilDestroy()
@Component({
    selector: 'ng-merchants-item-countries',
    templateUrl: './merchants-item-countries.component.html',
    styleUrls: ['./merchants-item-countries.component.scss'],
    imports: MerchantsItemCountriesImports,
    providers: MerchantsItemCountriesProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemCountriesComponent
  implements OnInit, OnInitActionsListener, OnDestroy, IDeactivateComponent
{
  private readonly alerts: AlertService = inject(AlertService);

  public countries$: Observable<TMerchantsItemViewCountries> =
    this.viewService.getStream('countries$');

  public dataFlags: MerchantsItemCountriesDataFlags = this.dataService.getFullState('flags');
  public viewFlags: MerchantsItemCountriesViewFlags = this.viewService.getFullState('flags');

  public searchValue: string = null;

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  private deactivateRef$: DeactivateDirective;

  constructor(
    private cdr: ChangeDetectorRef,
    private merchantService: MerchantsItemDataService,
    private dataService: MerchantsItemCountriesDataService,
    private viewService: MerchantsItemCountriesViewService,
  ) {}

  ngOnInit(): void {
    this.getCountries();
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMerchantsItemCountriesDataActions): void => {
        switch (action.type) {
          case 'get-countries': {
            this.afterGetCountries(action.payload);
            break;
          }
          case 'update-countries': {
            this.afterUpdateCountries();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
    this.viewService.destroy();
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  public get isDisabledDeactivate(): boolean {
    return this.viewFlags.isChangeCountriesList || this.dataFlags.isUpdatedCountries;
  }

  @Cache()
  public getDefaultMessage(type: 'empty' | 'not-found'): string {
    return this.viewService.getDataFromDB(['countries-list', 'messages', type]);
  }

  public get isDisabledReset(): boolean {
    return !this.viewFlags.isChangeCountriesList || this.dataFlags.isUpdatedCountries;
  }

  public reset(): void {
    const countriesMap: TMerchantCountriesMap = this.dataService.getStreamValue('countries$');

    this.handleCountries(countriesMap);
    this.viewService.setState('flags', 'isChangeCountriesList', false);
  }

  public selectCountry(type: TMerchantsItemCountriesType, country: ICountry): void {
    const method = type === 'available' ? 'removeFromAvailableList' : 'addToAvailableList';

    this.viewService[method](country);
  }

  private getCountries(): void {
    const { id: merchantId }: IMerchant = this.merchantService.getStreamValue('merchant$');

    this.dataService.getMerchantCountries(merchantId);
  }

  private afterGetCountries(countries: TMerchantCountriesMap): void {
    this.handleCountries(countries);
  }

  private handleCountries({ allCountries, excludedCountries }: TMerchantCountriesMap): void {
    const excludedCountriesCodes: string[] = excludedCountries.map((c: ICountry) => c.code);
    const excluded: ICountry[] = excludedCountries.concat();
    const available: ICountry[] = allCountries.filter(
      (c: ICountry) => !excludedCountriesCodes.includes(c.code),
    );
    const countries: TMerchantsItemViewCountries = {
      excluded,
      available,
    };

    this.viewService.emitToStream('countries$', countries);
  }

  public get isDisabledUpdate(): boolean {
    return !this.viewFlags.isChangeCountriesList;
  }

  public updateCountries(): void {
    const { id: merchantId }: IMerchant = this.merchantService.getStreamValue('merchant$');
    const { excluded }: TMerchantsItemViewCountries = this.viewService.getStreamValue('countries$');

    this.dataService.updateMerchantCountries(merchantId, excluded);
  }

  private afterUpdateCountries(): void {
    this.viewService.setState('flags', 'isChangeCountriesList', false);
    this.alerts.open('Countries have been saved');
  }
}
