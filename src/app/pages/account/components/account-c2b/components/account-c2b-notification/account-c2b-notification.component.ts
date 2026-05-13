import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TStatus } from '@core/types/state.types';

import { AccountC2BNotification } from '../../models/AccountC2BNotification.model';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { AccountC2BNotificationImports } from './imports/account-c2b-notification.imports';

@Component({
    selector: 'ng-account-c2b-notification',
    templateUrl: './account-c2b-notification.component.html',
    styleUrls: ['./account-c2b-notification.component.scss'],
    imports: AccountC2BNotificationImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountC2BNotificationComponent {
  public customStatusIcons: Partial<Record<TStatus, string>> = this.viewService.getDataFromDB([
    'notification',
    'custom-status-icons',
  ]);

  @Input() public notification: AccountC2BNotification;
  @Input() public mode: 'default' | 'transparent' = 'default';

  constructor(private viewService: AccountC2BViewService) {}
}
