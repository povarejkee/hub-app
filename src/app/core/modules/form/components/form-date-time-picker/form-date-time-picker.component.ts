import { formatDate } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { EnApp } from '@core/enums/app.enum';
import { checkDateRange } from '@core/handlers/utility.handlers';
import { Moment } from 'moment';

import { BaseDateFormControlComponent } from '../../classes/BaseDateFormControlComponent';
import { FormControlProvider } from '../../classes/FormControlProvider';
import { FormDateTimePickerImports } from './imports/form-date-time-picker.imports';
import { FormDateTimePickerProviders } from './providers/form-date-time-picker.providers';

@Component({
    selector: 'ng-form-date-time-picker',
    templateUrl: './form-date-time-picker.component.html',
    styleUrls: ['./form-date-time-picker.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: FormDateTimePickerImports,
    providers: [new FormControlProvider(FormDateTimePickerComponent), ...FormDateTimePickerProviders]
})
export class FormDateTimePickerComponent extends BaseDateFormControlComponent implements OnInit {
  public setValue(date: Moment): void {
    this.value = date?.toJSON() || null;
    this.onChange(this.value);
    this.onTouched();
    this.detect();
  }

  public writeValue(value: Date): void {
    this.value = checkDateRange(value, this.minDate, this.maxDate);
    this.detect();
  }

  public copyValue(): void {
    this.window.navigator.clipboard.writeText(formatDate(this.value, 'd.MM.y', EnApp.DATE_LOCALE));
  }
}
