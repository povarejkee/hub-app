import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { AccountHeaderImports } from './imports/account-header.imports';

@Component({
    selector: 'ng-account-header',
    templateUrl: './account-header.component.html',
    styleUrls: ['./account-header.component.scss'],
    imports: AccountHeaderImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountHeaderComponent {
  @Input({ required: true }) public status: string;
  @Input({ required: true }) public header: string;
  @Input({ required: true }) public isBadgeVisible: boolean;
  @Input({ required: true }) public rejectReason: string;
  @Input() public isFillingBlocked: boolean = false;
  @Input() public unlockFillingHint: string;
  @Input() public note: string;
}
