import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  signal,
  WritableSignal,
} from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';
import { MaskitoOptions } from '@maskito/core';
import { getDataFromDB } from '@noda-lib/utils/db';
import { ICallingCode } from '@store/modules/users/interfaces/ICallingCode';
import { UsersController } from '@store/modules/users/users.controller';
import { Observable } from 'rxjs';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { FormAutocompleteCountryCodesImports } from './imports/form-autocomplete-country-codes.imports';

@Component({
  selector: 'ng-form-autocomplete-country-codes',
  templateUrl: './form-autocomplete-country-codes.component.html',
  styleUrls: ['./form-autocomplete-country-codes.component.scss'],
  imports: FormAutocompleteCountryCodesImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormAutocompleteCountryCodesComponent {
  private usersController: UsersController = inject(UsersController);

  public control: FormControl;
  public readonly icon: WritableSignal<string> = signal(null);
  public readonly maskitoOptions: MaskitoOptions = getDataFromDB(SharedDB, [
    'callingCodesMaskitoOptions',
  ]);

  protected callingCodesOptions$: Observable<ICallingCode[]> =
    this.usersController.getCallingCodes();

  @Input({ required: true }) public locator: string;
  @Input()
  public placeholder: string = 'Select country phone code';
  @Input() public label: string = 'Country';
  @Input() public required: boolean = false;

  @Input({ required: true, alias: 'control' })
  public set _control(value: AbstractControl) {
    this.control = value as FormControl;
  }

  public toggleIcon(): void {
    this.icon.update(prev => (Boolean(prev) ? null : '@tui.search'));
  }

  public stringify({ name, code }: ICallingCode): string {
    return `${name} (${code})`;
  }
}
