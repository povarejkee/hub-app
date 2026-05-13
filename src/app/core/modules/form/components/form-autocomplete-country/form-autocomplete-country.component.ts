import {
  ChangeDetectionStrategy,
  Component,
  HostAttributeToken,
  inject,
  input,
  InputSignal,
} from '@angular/core';
import { BaseFormControlComponentV2 } from '@core/modules/form/classes/BaseFormControlComponentV2';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { convertToSelectOptions } from '@core/modules/form/handlers/form.handlers';
import { provideFormControl } from '@noda-lib/assets/tools';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';

import { FormAutocompleteCountryImports } from './imports';

@Component({
  selector: 'ng-form-autocomplete-country',
  templateUrl: './form-autocomplete-country.component.html',
  styleUrls: ['./form-autocomplete-country.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideFormControl(FormAutocompleteCountryComponent)],
  imports: FormAutocompleteCountryImports,
})
export class FormAutocompleteCountryComponent extends BaseFormControlComponentV2 {
  protected locator: string = inject(new HostAttributeToken('data-locator'), { optional: true });

  protected readonly countries: InputSignal<ICountryV2[]> = input.required();

  protected convertCountriesToSelectOptions(countries: ICountryV2[]): SelectOption[] {
    return convertToSelectOptions(countries, 'name', 'countryCode');
  }

  protected onModelChange(countryCode: string): void {
    this.setValue(countryCode);
  }
}
