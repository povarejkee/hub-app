import { inject, Injectable, TemplateRef } from '@angular/core';
import { AlertDB } from '@core/modules/services/alert/db';
import { EnAlert } from '@core/modules/services/alert/enums';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TuiAlertOptions, TuiAlertService } from '@taiga-ui/core';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private readonly alerts: TuiAlertService = inject(TuiAlertService);
  private readonly defaultOptions: Partial<TuiAlertOptions> = getDataFromDB(AlertDB, [
    'defaultOptions',
  ]);

  public open(
    content: TemplateRef<any> | string,
    type: keyof typeof EnAlert = 'success',
    options?: Partial<TuiAlertOptions>,
  ): void {
    const mergedOptions: Partial<TuiAlertOptions> = {
      ...this.defaultOptions,
      appearance: type,
      label: EnAlert[type],
      ...options,
    };
    this.alerts.open(content, mergedOptions).subscribe();
  }
}
