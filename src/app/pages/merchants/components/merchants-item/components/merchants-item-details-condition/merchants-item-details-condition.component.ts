import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';
import { ICompany } from '@store/modules/account/interfaces/ICompany';

import { MerchantsItemDetailsConditionImports } from './imports';

@Component({
    selector: 'ng-merchants-item-details-condition',
    templateUrl: './merchants-item-details-condition.component.html',
    styleUrls: ['./merchants-item-details-condition.component.scss'],
    imports: MerchantsItemDetailsConditionImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemDetailsConditionComponent {
  protected readonly company: InputSignal<ICompany> = input.required();
  protected readonly isChangedStatus: InputSignal<boolean> = input(false);
  protected readonly isEditable: InputSignal<boolean> = input(false);
}
