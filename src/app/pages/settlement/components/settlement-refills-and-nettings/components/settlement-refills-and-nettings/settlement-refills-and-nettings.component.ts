import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SettlementRefillsAndNettingsViewService } from '@page/settlement/components/settlement-refills-and-nettings/services/settlement-refills-and-nettings.view.service';
import { SettlementRefillsAndNettingsViewState } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.view.state';

import { SettlementRefillsAndNettingsImports } from './imports/settlement-refills-and-nettings.imports';
import { SettlementRefillsAndNettingsProviders } from './providers/settlement-refills-and-nettings.providers';

@Component({
    selector: 'ng-settlement-refills-and-nettings',
    templateUrl: './settlement-refills-and-nettings.component.html',
    styleUrls: ['./settlement-refills-and-nettings.component.scss'],
    imports: SettlementRefillsAndNettingsImports,
    providers: SettlementRefillsAndNettingsProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettlementRefillsAndNettingsComponent {
  public viewState: SettlementRefillsAndNettingsViewState = this.viewService.getFullState('state');

  constructor(private viewService: SettlementRefillsAndNettingsViewService) {}
}
