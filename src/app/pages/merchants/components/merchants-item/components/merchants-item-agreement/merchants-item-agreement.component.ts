import { ChangeDetectionStrategy, Component } from '@angular/core';

import { MerchantsItemAgreementImports } from './imports/merchants-item-agreement.imports';

@Component({
    selector: 'ng-merchants-item-agreement',
    templateUrl: './merchants-item-agreement.component.html',
    styleUrls: ['./merchants-item-agreement.component.scss'],
    imports: MerchantsItemAgreementImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemAgreementComponent {}
