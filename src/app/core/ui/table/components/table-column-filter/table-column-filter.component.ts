import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { Params } from '@angular/router';
import { RangeValue } from '@core/modules/form/classes/RangeValue';
import { TRangeDate } from '@core/modules/form/types/form.types';

import { TableFilterOption } from '../../classes/TableFilterOption';
import { TableColumnFilterImports } from './imports/table-column-filter.imports';

@Component({
  selector: 'ng-table-column-filter',
  templateUrl: './table-column-filter.component.html',
  styleUrls: ['./table-column-filter.component.scss'],
  imports: TableColumnFilterImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableColumnFilterComponent {
  public dateRangeControl: UntypedFormControl = new UntypedFormControl(null);
  public query: Params = {};

  @Input('filterOption') public filterOption: TableFilterOption;

  @Input('query')
  private set _query(value: Params) {
    this.query = value;
    this.checkControl(value);
  }

  @Output('filter') private _filter = new EventEmitter<Params>();

  private checkControl(query: Params): void {
    const {
      id,
      params: { controlType, setCustomDateKey },
    }: TableFilterOption = this.filterOption;

    switch (controlType) {
      case 'date-range': {
        let value: RangeValue;

        if (setCustomDateKey) {
          value = new RangeValue(query[id + 'From'], query[id + 'To']);
        } else {
          const { dateFrom = null, dateTo = null } = query;

          value = new RangeValue(dateFrom, dateTo);
        }

        this.dateRangeControl.setValue(value, {
          emitEvent: false,
          emitViewToModelChange: false,
        });

        break;
      }
    }
  }

  public changeDateRange(range: TRangeDate<string>): void {
    const {
      id,
      params: { setCustomDateKey },
    }: TableFilterOption = this.filterOption;
    const { dateFrom, dateTo }: TRangeDate<string> = range;

    let customRange: TRangeDate<string>;

    if (setCustomDateKey) {
      customRange = {
        [id + 'From']: dateFrom,
        [id + 'To']: dateTo,
      };
    }

    this._filter.emit(customRange || (range as any));
  }

  public changeValue(value: any): void {
    const {
      id,
      params: { shouldEmitCallback },
    }: TableFilterOption = this.filterOption;
    const filter: Params = { [id]: value };

    const shouldEmit: boolean = shouldEmitCallback ? shouldEmitCallback(value) : true;

    if (!shouldEmit) return;

    this._filter.emit(filter);
  }
}
