import { Provider } from '@angular/core';
import { SignalRService } from '@core/api/signalr/signalr.service';
import { SystemDataService } from '@page/system/services/system.data.service';
import { SystemViewService } from '@page/system/services/system.view.service';
import { SystemNotificationsService } from '@page/system/services/system-notifications.service';

export const SystemPageProviders: Provider[] = [
  SystemNotificationsService,
  SignalRService,
  SystemDataService,
  SystemViewService,
];
