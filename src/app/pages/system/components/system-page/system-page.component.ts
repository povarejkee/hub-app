import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  EffectRef,
  inject,
  OnDestroy,
  OnInit,
  Signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { SignalRService } from '@core/api/signalr/signalr.service';
import { AUTH_SERVICE } from '@core/modules/auth/inject/auth.injection';
import { IAuthService } from '@core/modules/auth/interfaces/IAuthService';
import { Initialize } from '@noda-lib/utils/decorators';
import { TSignalState } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { SystemDataService } from '@page/system/services/system.data.service';
import { SystemNotificationsService } from '@page/system/services/system-notifications.service';
import { EnMerchantStatus } from '@store/modules/merchants/enums/merchants.enums';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';

import { SystemViewService } from '../../services/system.view.service';
import { SystemViewFlags } from '../../states/system.view.flags';
import { SystemPageImports } from './imports/system-page.imports';
import { SystemPageProviders } from './providers/system-page.providers';

@Component({
    selector: 'ng-system-page',
    templateUrl: './system-page.component.html',
    styleUrls: ['./system-page.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: SystemPageImports,
    providers: SystemPageProviders
})
export class SystemPageComponent implements OnInit, OnDestroy {
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly authService: IAuthService = inject(AUTH_SERVICE);
  private readonly signalRService: SignalRService<null> = inject(SignalRService);
  private readonly notificationsService: SystemNotificationsService = inject(
    SystemNotificationsService,
  );
  private readonly dataService: SystemDataService = inject(SystemDataService);
  private readonly viewService: SystemViewService = inject(SystemViewService);
  private readonly router: Router = inject(Router);

  private rootStore: Store<RootStore> = useRootStore();
  protected merchant: Signal<IMerchant> = this.rootStore.accountMerchant;
  protected user: Signal<IUser> = this.rootStore.user;

  public readonly viewFlags: TSignalState<SystemViewFlags> =
    this.viewService.getFullSignalState('flags');

  protected shouldNavigate: Signal<boolean> = computed(() => {
    const isOnboardingStage: boolean =
      !this.user().merchantStatus || this.user()?.merchantStatus === EnMerchantStatus.Onboarding;

    return !isOnboardingStage;
  });

  private initializeSignalR: EffectRef = effect(() => {
    const merchantId: string = this.merchant()?.id;

    if (merchantId) {
      this.signalRService.connect(merchantId);
      this.notificationsService.initSignalRActionsListener();
    }
  });

  @Initialize()
  public initDetectionChanges(): void {
    this.viewService.detectChanges('default');
  }

  ngOnInit(): void {
    this.getMerchant();
  }

  ngOnDestroy(): void {
    this.signalRService.destroy();
  }

  private getMerchant(): void {
    const isNotOnboardingRoute: boolean = !this.router.url.includes('/onboarding');

    if (isNotOnboardingRoute) {
      this.dataService.getAccountMerchant();
    }
  }
}
