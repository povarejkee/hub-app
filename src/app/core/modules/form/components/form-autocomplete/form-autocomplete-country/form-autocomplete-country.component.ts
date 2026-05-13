import { AfterViewInit, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgControl } from '@angular/forms';
import { FormControlProvider } from '@core/modules/form/classes/FormControlProvider';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { FormAutocompleteComponent } from '@core/modules/form/components/form-autocomplete/form-autocomplete.component';
import { untilDestroyed } from '@ngneat/until-destroy';
import { isNullish } from '@noda-lib/utils/handlers';
import { ICountry } from '@store/modules/locations/interfaces/ICountry';
import { LocationsController } from '@store/modules/locations/locations.controller';
import {
  debounceTime,
  delay,
  distinctUntilChanged,
  filter,
  map,
  startWith,
  take,
} from 'rxjs/operators';

import { FormAutocompleteCountryImports } from './imports/form-autocomplete-country.imports';
import { FormAutocompleteCountryProviders } from './providers/form-autocomplete-country.providers';

@Component({
  selector: 'ng-form-autocomplete-country',
  templateUrl: '../form-autocomplete.component.html',
  styleUrls: ['../form-autocomplete.component.scss'],
  providers: [
    new FormControlProvider(FormAutocompleteCountryComponent),
    ...FormAutocompleteCountryProviders,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: FormAutocompleteCountryImports,
})
export class FormAutocompleteCountryComponent
  extends FormAutocompleteComponent
  implements AfterViewInit
{
  private locationsController: LocationsController = inject(LocationsController);
  override ngAfterViewInit(): void {
    super.ngAfterViewInit();

    this.initCountryOptions();
  }

  private initCountryOptions(): void {
    this.inputValueFormatter = (opt: SelectOption<ICountry>) => opt.title;
    this.loading = true;

    this.locationsController
      .getCountries()
      .pipe(
        filter(Boolean),
        take(1),
        map((countries: ICountry[]) => {
          return countries.map(
            (country: ICountry) => new SelectOption(country.name, country.code, { ...country }),
          );
        }),
      )
      .subscribe((options: SelectOption<ICountry>[]) => {
        this.loading = false;
        this.updateOptions(options);
        this.updateInputValue(this.value);

        if (this.handleChildren) this.initControlCountryValueListener();
      });
  }

  private initControlCountryValueListener(): void {
    this.formControl?.valueChanges
      .pipe(
        startWith(this.value),
        delay(0),
        distinctUntilChanged(),
        debounceTime(50),
        untilDestroyed(this),
      )
      .subscribe((value: string) => {
        this.setGeoChildrenStatus(value);
      });
  }

  private setGeoChildrenStatus(value: any): void {
    const children: string[] = ['state', 'city'];
    const {
      control: { parent },
    }: NgControl = this.formControl;
    const method: 'disable' | 'enable' = isNullish(value) ? 'disable' : 'enable';

    if (!this.disabled) {
      children.forEach((c: string) => parent.get(c)?.[method]());
    }
  }
}
