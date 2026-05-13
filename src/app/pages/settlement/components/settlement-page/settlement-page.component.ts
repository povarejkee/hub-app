import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IOption } from '@core/interfaces/IOption';
import { getDataFromDB } from '@noda-lib/utils/db';
import { SettlementDB } from '@page/settlement/db/settlement.db';

import { SettlementPageImports } from './imports/settlement-page.imports';

@Component({
    selector: 'ng-settlement-page',
    templateUrl: './settlement-page.component.html',
    styleUrls: ['./settlement-page.component.scss'],
    imports: SettlementPageImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettlementPageComponent {
  public options: IOption<['title', 'url']>[] = getDataFromDB(SettlementDB, ['options']);
}
