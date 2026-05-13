import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PayoutsPageImports } from './imports/payouts-page.imports';
import { PayoutsPageProviders } from './providers/payouts-page.providers';

@Component({
    selector: 'ng-payouts-page',
    templateUrl: './payouts-page.component.html',
    styleUrls: ['./payouts-page.component.scss'],
    imports: PayoutsPageImports,
    providers: PayoutsPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PayoutsPageComponent {}
