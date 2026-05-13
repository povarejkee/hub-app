import { ChangeDetectionStrategy, Component, inject, OnDestroy, Signal } from '@angular/core';
import { IOption } from '@core/interfaces/IOption';
import { Cache } from '@noda-lib/utils/decorators';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountViewService } from '@page/account/services/account.view.service';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { TUserRole } from '@store/modules/users/types/users.types';
import { RootStore } from '@store/store/classes/Store.model';

import { AccountPageImports } from './imports/account-page.imports';
import { AccountPageProviders } from './providers/account-page.providers';

@Component({
  selector: 'ng-account-page',
  templateUrl: './account-page.component.html',
  styleUrls: ['./account-page.component.scss'],
  imports: AccountPageImports,
  providers: AccountPageProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountPageComponent implements OnDestroy {
  private dataService: AccountDataService = inject(AccountDataService);
  private viewService: AccountViewService = inject(AccountViewService);

  private rootStore: Store<RootStore> = useRootStore();
  public merchant: Signal<IMerchant> = this.rootStore.accountMerchant;
  private user: IUser = this.rootStore.store.get('user');

  private readonly options: IOption<['title', 'url']>[] = this.viewService.getDataFromDB([
    'navigation',
    'options',
  ]);

  @Cache()
  public getNavOptions(): IOption<['title', 'url']>[] {
    const userRole: TUserRole = EnUserRole[this.user.role] as TUserRole;
    const excludedRolesOptions: Record<TUserRole, string[]> = this.viewService.getDataFromDB([
      'navigation',
      'excludedRolesOptions',
    ]);
    const routes: string[] = excludedRolesOptions[userRole];

    if (!routes) return this.options;

    return this.options.filter(o => !routes.includes(o.params.url));
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }
}
