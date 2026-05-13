import { Injectable } from '@angular/core';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { EnWelcomeStepValue } from '@page/welcome/enums/welcome.enums';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { AccountController } from '@store/modules/account/account.controller';
import { IManager } from '@store/modules/managers/interfaces/IManager';
import { WelcomeApiService } from '@store/modules/welcome/welcome.api.service';
import { RootStore } from '@store/store/classes/Store.model';
import { BehaviorSubject, map, tap } from 'rxjs';

import { WelcomeDataFlags } from '../states/welcome.data.flags';
import { TWelcomeDataActions } from '../types/welcome.types';

@Injectable()
export class WelcomeDataService extends ExtendsFactory(
  State({
    flags: WelcomeDataFlags,
  }),
  ServiceManager<TFullManagers, TWelcomeDataActions, WelcomeDataService>(),
) {
  public steps$: BehaviorSubject<IWelcomeStep[]> = new BehaviorSubject(null);
  public manager$: BehaviorSubject<IManager> = new BehaviorSubject(null);
  private rootStore: Store<RootStore> = useRootStore();

  constructor(
    private accountController: AccountController,
    private welcomeApiService: WelcomeApiService,
  ) {
    super();
  }

  public getAccountManager(): void {
    this.setState('flags', 'isLoadingManager', true);

    const next = (manager: IManager) => {
      this.setState('flags', 'isLoadingManager', false);
      this.emitToStream('manager$', manager);
      this.action(new ServiceAction('get-account-manager', manager));
    };

    this.accountController.getManager().pipe(this.untilDestroyed()).subscribe(next);
  }

  public getSteps(): void {
    this.setState('flags', 'isLoadingSteps', true);

    const next = (steps: IWelcomeStep[]) => {
      this.setState('flags', 'isLoadingSteps', false);
      this.emitToStream('steps$', steps);
      this.action(new ServiceAction('get-steps', steps));
    };

    this.welcomeApiService
      .getWelcomeSteps()
      .pipe(
        tap((response: IWelcomeStep[]) => {
          this.rootStore.welcomeSteps.set(response);
        }),
        map(this.filterSteps),
        this.untilDestroyed(),
      )
      .subscribe(next);
  }

  public destroy(): void {
    this.resetStreams(['manager$', 'steps$']);
    this.resetStates(['flags']);
  }

  private filterSteps(steps: IWelcomeStep[]): IWelcomeStep[] {
    const forbiddenStepIds: number[] = [
      EnWelcomeStepValue.CompanyDetails,
      EnWelcomeStepValue.ServiceDetails,
      EnWelcomeStepValue.LegalDocs,
    ];

    return steps.filter(({ value }) => !forbiddenStepIds.includes(value));
  }
}
