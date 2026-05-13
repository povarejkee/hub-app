import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IDocument } from '@core/ui/document/interfaces/IDocument';
import { getDataFromDB } from '@noda-lib/utils/db';
import { IntegrationDB } from '@page/integration/db/integration.db';

import { IntegrationPageImports } from './imports/integration-page.imports';

@Component({
    selector: 'ng-integration-page',
    templateUrl: './integration-page.component.html',
    styleUrls: ['./integration-page.component.scss'],
    imports: IntegrationPageImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntegrationPageComponent {
  public readonly documents: IDocument[] = getDataFromDB(IntegrationDB, [
    'cards',
    'documents',
  ]);
}
