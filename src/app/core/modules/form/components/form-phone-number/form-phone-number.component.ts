import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  InputSignal,
  OnInit,
  Signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { maskitoGetCountryFromNumber } from '@maskito/phone';
import { TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { CacheRequest } from '@noda-lib/utils/http';
import { TuiCountryIsoCode } from '@taiga-ui/i18n';
import {
  TUI_INPUT_PHONE_INTERNATIONAL_OPTIONS,
  TuiInputPhoneInternationalOptions,
} from '@taiga-ui/kit';
import {
  getCountries,
  getCountryCallingCode,
  MetadataJson,
  validatePhoneNumberLength,
} from 'libphonenumber-js';
import { from, map, startWith } from 'rxjs';
import { CacheHub } from 'src/app/api/cache.api.hub';

import { TTextfieldSize } from '../../types/form.types';
import { FormPhoneNumberImports } from './imports/form-phone-number.imports';
import { FormPhoneNumberProviders } from './providers/form-phone-number.providers';

@Component({
  selector: 'ng-form-phone-number',
  templateUrl: './form-phone-number.component.html',
  imports: FormPhoneNumberImports,
  providers: FormPhoneNumberProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormPhoneNumberComponent implements OnInit {
  private injector: Injector = inject(Injector);
  protected readonly options: TuiInputPhoneInternationalOptions = inject(
    TUI_INPUT_PHONE_INTERNATIONAL_OPTIONS,
  );
  protected readonly metadata: Signal<MetadataJson> = toSignal(from(this.options.metadata));
  private inputElement: Signal<ElementRef<HTMLInputElement>> = viewChild('input', {
    read: ElementRef,
  });

  private phoneCountryCodes$: CacheRequest<TuiCountryIsoCode[]> =
    inject(CacheHub).phoneCountryCodes$.cache();

  protected locator: InputSignal<string> = input.required<string>();
  protected label: InputSignal<string> = input<string>('Phone or Whatsapp number (required)');
  protected placeholder: InputSignal<string> = input<string>('000-00-00');
  protected tuiTextfieldSize: InputSignal<TTextfieldSize> = input<TTextfieldSize>('m');
  protected phoneNumberControl: InputSignal<FormControl> = input.required();
  protected countryCodeControl: InputSignal<FormControl> = input.required();
  protected readonly overrideErrorsStrategyFn: InputSignal<TOverrideErrorsStrategyFn> = input(null);

  protected excludedCountries: InputSignal<Set<string>> = input<Set<string>>(new Set(['']));

  protected fullPlaceholder: Signal<string>;

  private tuiCountries: Signal<Set<TuiCountryIsoCode>> = computed(
    () => new Set(getCountries() as TuiCountryIsoCode[]),
  );
  protected filteredPhoneCountryCodes: Signal<TuiCountryIsoCode[]> = computed(() =>
    this.phoneCountryCodes$
      .value()
      ?.filter(
        (code: TuiCountryIsoCode) =>
          !this.excludedCountries()?.has(code) && this.tuiCountries().has(code),
      ),
  );

  ngOnInit(): void {
    this.initializePlaceholder();
  }

  private initializePlaceholder(): void {
    const initialPlaceholder: string = this.getFullPlaceholder(this.countryCodeControl().value);

    this.fullPlaceholder = toSignal<string>(
      this.countryCodeControl().valueChanges.pipe(
        map((value: TuiCountryIsoCode) => this.getFullPlaceholder(value)),
        startWith(initialPlaceholder),
      ),
      {
        injector: this.injector,
      },
    );
  }

  // нужно чтобы перебить восхитительную логику тайги, когда при вставке добавляется префикс +, что меняет код страны
  protected onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const INVALID_PHONE_CHAR_REGEX: RegExp = /[^+\d]/g;
    const cleanedData: string = (event.clipboardData?.getData('text') || '').replace(
      INVALID_PHONE_CHAR_REGEX,
      '',
    );

    if (!cleanedData) return;

    if (cleanedData.startsWith('+')) {
      this.handlePhoneWithCountryCode(cleanedData);

      return;
    }

    const currentCountryIsoCode: TuiCountryIsoCode = this.countryCodeControl().value;

    if (currentCountryIsoCode) {
      this.handlePhoneWithoutCountryCallingCode(cleanedData, currentCountryIsoCode);

      return;
    }

    this.setPhoneNumberValue(cleanedData);
  }

  private handlePhoneWithCountryCode(cleanedData: string): void {
    const countryIsoCode: TuiCountryIsoCode = maskitoGetCountryFromNumber(
      cleanedData,
      this.metadata(),
    );

    if (countryIsoCode) {
      this.countryCodeControl().setValue(countryIsoCode);

      // ждем пока сработает маска после смены страны, и только потом сетаем номер
      requestAnimationFrame(() => this.setPhoneNumberValue(cleanedData));
    }
  }

  private handlePhoneWithoutCountryCallingCode(
    cleanedData: string,
    currentCountryIsoCode: TuiCountryIsoCode,
  ): void {
    const currentCountryCallingCode: string = getCountryCallingCode(currentCountryIsoCode);
    const minNumberLength: number = currentCountryCallingCode.length + 2; // здесь 2 - это "+" + 1 цифра номера
    let newValue: string = `+${currentCountryCallingCode}${cleanedData}`;

    while (this.isPhoneNumberTooLong(newValue, minNumberLength)) {
      newValue = newValue.slice(0, -1);
    }

    this.setPhoneNumberValue(newValue);
  }

  private isPhoneNumberTooLong(newValue: string, minNumberLength: number): boolean {
    return newValue.length > minNumberLength && validatePhoneNumberLength(newValue) === 'TOO_LONG';
  }

  private getFullPlaceholder(value: TuiCountryIsoCode): string {
    return `+${getCountryCallingCode(value)} ${this.placeholder()}`;
  }

  protected onCountryIsoCodeChange(countryIsoCode: TuiCountryIsoCode): void {
    this.countryCodeControl().setValue(countryIsoCode);
    this.countryCodeControl().markAsDirty();
  }

  private clearSelection(): void {
    requestAnimationFrame(() => {
      const element: HTMLInputElement = this.inputElement().nativeElement;

      if (element) {
        const valueLength: number = element.value.length;

        element.setSelectionRange(valueLength, valueLength);
      }
    });
  }

  private setPhoneNumberValue(newValue: string): void {
    this.phoneNumberControl().setValue(newValue);
    this.phoneNumberControl().markAsDirty();
    this.phoneNumberControl().updateValueAndValidity();
    this.clearSelection();
  }
}
