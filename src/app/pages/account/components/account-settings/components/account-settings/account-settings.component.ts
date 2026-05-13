import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { condition } from '@noda-lib/utils/handlers';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { IWebhookSettings } from '@store/modules/account/interfaces/IWebhookSettings';
import { distinctUntilChanged, Observable, skip } from 'rxjs';

import { AccountSettingsDataService } from '../../services/account-settings.data.service';
import { AccountSettingsDataFlags } from '../../states/account-settings.data.flags';
import { TAccountSettingsAction } from '../../types/account-settings.types';
import { AccountSettingsImports } from './imports/account-settings.imports';
import { AccountSettingsProviders } from './providers/account-settings.providers';

@UntilDestroy()
@Component({
    selector: 'ng-account-settings',
    templateUrl: './account-settings.component.html',
    styleUrls: ['./account-settings.component.scss'],
    imports: AccountSettingsImports,
    providers: AccountSettingsProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountSettingsComponent implements OnInit, OnDestroy, OnInitActionsListener {
  private readonly alerts: AlertService = inject(AlertService);

  public webhookSettings$: Observable<IWebhookSettings> =
    this.dataService.getStream('webhookSettings$');

  public webhookControl: FormControl = new FormControl();

  public dataFlags: AccountSettingsDataFlags = this.dataService.getFullState('flags');

  constructor(
    private dataService: AccountSettingsDataService,
    private cdr: ChangeDetectorRef,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountSettingsAction) => {
        switch (action.type) {
          case 'get-webhook-settings': {
            this.afterGetWebhookSettings(action.payload);
            break;
          }
          case 'save-webhook-settings': {
            this.afterSaveWebhookSettings(action.payload);
            this.cdr.detectChanges();
            break;
          }
        }
      });
  }

  ngOnInit(): void {
    this.dataService.getWebhooksSettings();
    this.initWebhookSettingChangesSub();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  private initWebhookSettingChangesSub(): void {
    this.webhookControl.valueChanges
      .pipe(distinctUntilChanged(), skip(1), untilDestroyed(this))
      .subscribe((value: boolean) => this.updateWebhookSetting(value));
  }

  private updateWebhookSetting(value: boolean): void {
    this.dataService.saveWebhookSettings({ isDetailedHooksEnabled: value });
  }

  private afterGetWebhookSettings(payload: IWebhookSettings): void {
    this.webhookControl.setValue(payload.isDetailedHooksEnabled, {
      emitEvent: false,
    });
  }

  private afterSaveWebhookSettings(payload: IWebhookSettings): void {
    const message: string = condition(
      payload.isDetailedHooksEnabled,
      '‘Extended Webhooks’ option has been switched on',
      '‘Extended Webhooks’ option has been switched off',
    );

    this.alerts.open(message);
  }
}
