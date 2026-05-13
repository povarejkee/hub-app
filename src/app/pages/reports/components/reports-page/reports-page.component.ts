import { ChangeDetectionStrategy, Component, inject, OnDestroy, Signal } from '@angular/core';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { ReportsDataService } from '@page/reports/services/reports.data.service';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';

import { ReportsPageImports } from './imports/reports-page.imports';
import { ReportsPageProviders } from './providers/reports-page.providers';

@Component({
    selector: 'ng-reports-page',
    templateUrl: './reports-page.component.html',
    styleUrls: ['./reports-page.component.scss'],
    imports: ReportsPageImports,
    providers: ReportsPageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReportsPageComponent implements OnDestroy {
  private dataService: ReportsDataService = inject(ReportsDataService);

  private rootStore: Store<RootStore> = useRootStore();
  public user: Signal<IUser> = this.rootStore.user;

  ngOnDestroy(): void {
    this.dataService.destroy();
  }
}
