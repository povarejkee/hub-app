import { formatDate } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { EnApp } from '@core/enums/app.enum';
import { replaceTags } from '@noda-lib/utils/handlers';

import { AccountC2BNotification } from '../../models/AccountC2BNotification.model';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { TAccountC2BNotificationsMap } from '../../types/account-c2b.types';
import { AccountC2BWaitingImports } from './imports/account-c2b-waiting.imports';

@Component({
    selector: 'ng-account-c2b-waiting',
    templateUrl: './account-c2b-waiting.component.html',
    styleUrls: ['./account-c2b-waiting.component.scss'],
    imports: AccountC2BWaitingImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountC2BWaitingComponent implements OnInit {
  public notification: AccountC2BNotification;

  @Input() public date: string;

  constructor(private viewService: AccountC2BViewService) {}

  ngOnInit(): void {
    this.initNotification();
  }

  private initNotification(): void {
    const notificationsMap: TAccountC2BNotificationsMap = this.viewService.getDataFromDB([
      'notification',
      'items-map',
    ]);
    const notification: AccountC2BNotification = notificationsMap.waiting;
    notification.description = replaceTags(notification.description, {
      date: formatDate(this.date, 'dd&#8288;-&#8288;MMM&#8288;-&#8288;y', EnApp.DATE_LOCALE, 'UTC'),
    });

    this.notification = notification;
  }
}
