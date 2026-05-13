import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';

import { TMerchantsItemC2BNotification } from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BNotificationImports } from './imports/merchants-item-c2b-notification.imports';

@Component({
    selector: 'ng-merchants-item-c2b-notification',
    templateUrl: './merchants-item-c2b-notification.component.html',
    styleUrls: ['./merchants-item-c2b-notification.component.scss'],
    imports: MerchantsItemC2BNotificationImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemC2BNotificationComponent implements OnInit {
  @Input() public notification: TMerchantsItemC2BNotification;

  constructor() {}

  ngOnInit(): void {}
}
