import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IDocument } from '@core/ui/document/interfaces/IDocument';
import { getDataFromDB } from '@noda-lib/utils/db';
import { IntegrationOuterDB } from '@page/integration-outer/db/integration-outer.db';

import { IntegrationOuterPageImports } from './imports/integration-outer-page.imports';

@Component({
    selector: 'ng-integration-outer-page',
    templateUrl: './integration-outer-page.component.html',
    styleUrls: ['./integration-outer-page.component.scss'],
    imports: IntegrationOuterPageImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntegrationOuterPageComponent {
  public readonly documents: IDocument[] = getDataFromDB(IntegrationOuterDB, [
    'documents',
  ]);
}
