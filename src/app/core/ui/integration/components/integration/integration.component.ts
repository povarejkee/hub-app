import { ChangeDetectionStrategy, Component } from '@angular/core';

import { IntegrationImports } from './imports/integration.imports';

@Component({
    selector: 'ng-integration',
    templateUrl: './integration.component.html',
    styleUrls: ['./integration.component.scss'],
    imports: IntegrationImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntegrationComponent {}
