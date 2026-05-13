import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { AccountController } from '@store/modules/account/account.controller';
import { IWebhookSettings } from '@store/modules/account/interfaces/IWebhookSettings';
import { BehaviorSubject } from 'rxjs';

import { AccountSettingsDataFlags } from '../states/account-settings.data.flags';
import { TAccountSettingsAction } from '../types/account-settings.types';

@Injectable()
export class AccountSettingsDataService extends ExtendsFactory(
  State({ flags: AccountSettingsDataFlags }),
  ServiceManager<TFullManagers, TAccountSettingsAction, AccountSettingsDataService>(),
) {
  public webhookSettings$: BehaviorSubject<IWebhookSettings> =
    new BehaviorSubject<IWebhookSettings>(null);

  constructor(private accountController: AccountController) {
    super();
  }

  public getWebhooksSettings(): void {
    const next = (settings: IWebhookSettings) => {
      this.emitToStream('webhookSettings$', settings);
      this.action(new ServiceAction('get-webhook-settings', settings));
    };

    this.accountController.getWebhookSettings().pipe(this.untilDestroyed()).subscribe(next);
  }

  public saveWebhookSettings(settings: IWebhookSettings): void {
    this.setState('flags', 'isSavedWebhookSettings', true);

    const next = (settings: IWebhookSettings) => {
      this.setState('flags', 'isSavedWebhookSettings', false);
      this.action(new ServiceAction('save-webhook-settings', settings));
    };

    this.accountController
      .saveWebhookSettings(settings)
      .pipe(this.untilDestroyed())
      .subscribe(next);
  }

  public destroy(): void {
    this.resetStates(['flags']);
    this.resetStreams(['webhookSettings$']);
    this.unsubscribe();
  }
}
