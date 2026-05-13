import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  Signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { RouterService } from '@core/modules/services/routing.service';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { WINDOW } from '@noda-lib/utils/injection';
import { OnInitDetectChanges, TSignalState } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { SystemDB } from '@page/system/db/system.db';
import { EnMerchantStatus } from '@store/modules/merchants/enums/merchants.enums';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';
import { RootApiHub } from 'src/app/api';
import {
  INavFeatures,
  TExtraFeatureKeys,
  TFeatureKeys,
} from 'src/app/api/interfaces/nav-sidebar.interface';

import { SystemViewService } from '../../services/system.view.service';
import { SystemViewFlags } from '../../states/system.view.flags';
import { TNavOption } from '../../types/system.types';
import { SystemNavigationImports } from './imports/system-navigation.imports';

@Component({
  selector: 'ng-system-navigation',
  templateUrl: './system-navigation.component.html',
  styleUrls: ['./system-navigation.component.scss'],
  imports: SystemNavigationImports,
  exportAs: 'navbarRef',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemNavigationComponent implements OnInitDetectChanges, OnInit {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private router: Router = inject(Router);
  private routerService: RouterService = inject(RouterService);
  private window: Window = inject(WINDOW);
  protected viewService: SystemViewService = inject(SystemViewService);

  private rootStore: Store<RootStore> = useRootStore();
  protected readonly user: Signal<IUser> = this.rootStore.user;
  protected readonly merchant: Signal<IMerchant> = this.rootStore.accountMerchant;
  private menuItems: WritableSignal<INavFeatures> = inject(RootApiHub).menuItems$.value;

  protected readonly viewFlags: TSignalState<SystemViewFlags> =
    this.viewService.getFullSignalState('flags');

  protected readonly isOnboardingStageMerchant: Signal<boolean> = computed(
    () => this.user().merchantStatus === EnMerchantStatus.Onboarding,
  );
  protected readonly toggleIcon: Signal<string> = computed(() =>
    this.viewFlags.isShowMenu() ? 'double_arrow_left' : 'double_arrow_right',
  );

  protected navOptions: Signal<TNavOption[]> = computed(() =>
    this.menuItems() ? this.getNavOptions() : [],
  );

  @Initialize()
  public initDetectChangesListener(): void {
    this.viewService.detectChanges('default');
  }

  ngOnInit(): void {
    this.checkScreenWidth();
    this.initRouterNavigateListener();
  }

  private getNavOptions(): TNavOption[] {
    const options: Array<TNavOption> = getDataFromDB(SystemDB, [
      'nav',
      'options',
    ]);

    return options.filter(
      (o: TNavOption) =>
        this.menuItems().features[o.id as TFeatureKeys] ||
        this.menuItems().extraFeatures[o.id as TExtraFeatureKeys],
    );
  }

  private checkScreenWidth(): void {
    if (this.window.innerWidth < 1024 && this.viewFlags.isShowMenu()) {
      this.viewService.toggleNav();
    }
  }

  private initRouterNavigateListener(): void {
    this.routerService
      .getCurrentRoute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.cdr.markForCheck();
      });
  }

  protected isActiveRoute(url: string): boolean {
    const currentUrl: string = this.router.url;

    if (url === '/') {
      return currentUrl === '/';
    }

    return currentUrl.startsWith(url);
  }

  protected navigate(opt: TNavOption): void {
    const currentRoute: string = this.router.url.split('?')[0];

    if (currentRoute === opt.params.url) {
      return;
    }

    this.router.navigateByUrl(opt.params.url);
  }

  protected logout(): void {
    this.router.navigate(['/logout'], { skipLocationChange: true });
  }
}
