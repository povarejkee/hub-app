import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

import { AccountMerchantInfoImports } from './imports/account-merchant-info.imports';

@Component({
    selector: 'ng-account-merchant-info',
    templateUrl: './account-merchant-info.component.html',
    styleUrls: ['./account-merchant-info.component.scss'],
    imports: AccountMerchantInfoImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountMerchantInfoComponent {
  @Input() public merchant: IMerchant;
}
