import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ReconciliationPageImports } from './imports/reconciliation-page.imports';
import { ReconciliationPageProviders } from './providers/reconciliation-page.providers';

@Component({
    selector: 'ng-reconciliation-page',
    templateUrl: './reconciliation-page.component.html',
    styleUrls: ['./reconciliation-page.component.scss'],
    imports: ReconciliationPageImports,
    providers: ReconciliationPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReconciliationPageComponent {}
