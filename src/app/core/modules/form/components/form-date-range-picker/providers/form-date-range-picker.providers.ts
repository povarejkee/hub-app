import { Provider } from '@angular/core';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import {
  MAT_MOMENT_DATE_ADAPTER_OPTIONS,
  MomentDateAdapter,
} from '@angular/material-moment-adapter';
import { getDataFromDB } from '@noda-lib/utils/db';

import { FormDB } from '../../../db/form.db';

export const FormDateRangePickerProviders: Provider[] = [
  {
    provide: DateAdapter,
    useClass: MomentDateAdapter,
    deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
  },

  {
    provide: MAT_DATE_FORMATS,
    useValue: getDataFromDB(FormDB, ['dateFormats']),
  },

  { provide: MAT_MOMENT_DATE_ADAPTER_OPTIONS, useValue: { useUtc: true } },
];
