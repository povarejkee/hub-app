import { inject, Injectable } from '@angular/core';
import { OnInitSignalRActionsListener } from '@core/api/signalr/interfaces/OnInitSignalRActionsListener.hook';
import { SignalRService } from '@core/api/signalr/signalr.service';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { AlertModel } from '@core/modules/services/alert/classes/AlertModel';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';

import { SystemDB } from '../db/system.db';
import { TSystemNotificationActions, TSystemNotificationAlerts } from '../types/system.types';

@UntilDestroy()
@Injectable()
export class SystemNotificationsService
  extends ExtendsFactory(State({ db: SystemDB }))
  implements OnInitSignalRActionsListener
{
  private readonly alerts: AlertService = inject(AlertService);
  private alertMessages: TSystemNotificationAlerts = this.getDataFromDB([
    'notifications',
    'alerts',
  ]);

  constructor(private signalRService: SignalRService<TSystemNotificationActions>) {
    super();
  }

  public initSignalRActionsListener(): void {
    const actions: Array<TSystemNotificationActions['type']> = this.getDataFromDB([
      'notifications',
      'actions',
    ]);

    this.signalRService
      .on(actions)
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        const { content, type }: AlertModel = this.alertMessages[action.type];

        this.alerts.open(content, type);
      });
  }
}
