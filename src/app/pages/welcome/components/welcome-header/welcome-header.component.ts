import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

import { getCurrencyByLocationId } from '../../handlers/welcome.handlers';
import { WelcomeHeaderImports } from './imports/welcome-header.imports';

@Component({
    selector: 'ng-welcome-header',
    templateUrl: './welcome-header.component.html',
    styleUrls: ['./welcome-header.component.scss'],
    imports: WelcomeHeaderImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomeHeaderComponent {
  @Input() public merchant: IMerchant;

  public getCurrency(locationId: number): string {
    return getCurrencyByLocationId(locationId);
  }
}
