import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';
import { IAdditionalCompanyInfo } from '@store/modules/account/interfaces/ICompany';

import { MerchantsItemDetailsAdminInfoImports } from './imports';

@Component({
    selector: 'ng-merchants-item-details-admin-info',
    templateUrl: './merchants-item-details-admin-info.component.html',
    styleUrls: ['./merchants-item-details-admin-info.component.scss'],
    imports: MerchantsItemDetailsAdminInfoImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemDetailsAdminInfoComponent {
  protected readonly additionalCompanyInfo: InputSignal<IAdditionalCompanyInfo> = input.required();
  protected readonly managerName: InputSignal<string> = input(null);
}
