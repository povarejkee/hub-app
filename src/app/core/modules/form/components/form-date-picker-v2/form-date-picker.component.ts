import {
  ChangeDetectionStrategy,
  Component,
  computed,
  HostAttributeToken,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { BaseFormControlComponentV2 } from '@core/modules/form/classes/BaseFormControlComponentV2';
import { provideFormControl } from '@noda-lib/assets/tools';
import { TuiDay } from '@taiga-ui/cdk';

import { FormDatePickerImports } from './imports';

@Component({
  selector: 'ng-form-date-picker',
  templateUrl: './form-date-picker.component.html',
  styleUrls: ['./form-date-picker.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideFormControl(FormDatePickerComponent)],
  imports: FormDatePickerImports,
})
export class FormDatePickerComponent extends BaseFormControlComponentV2<string> {
  protected locator: string = inject(new HostAttributeToken('data-locator'), { optional: true });

  protected readonly maxDate: Signal<TuiDay> = computed(() =>
    this.disableFutureDates() ? TuiDay.currentLocal() : null,
  );

  protected readonly internalValue: Signal<TuiDay> = computed(() =>
    this.value() ? TuiDay.fromUtcNativeDate(new Date(this.value())) : null,
  );

  protected readonly disableFutureDates: InputSignal<boolean> = input(false);

  protected onModelChange(value: TuiDay): void {
    if (!value) {
      this.setValue(null);

      return;
    }

    const { day, month, year }: TuiDay = value;
    const formattedValue: string = new Date(Date.UTC(year, month, day)).toISOString();
    this.setValue(formattedValue);
  }

  protected onFocusedChange(value: boolean): void {
    if (!value) {
      this.onTouched();
    }
  }
}
