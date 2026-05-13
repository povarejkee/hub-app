import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  Signal,
} from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { WelcomeDataService } from '@page/welcome/services/welcome.data.service';
import { TWelcomeDataActions } from '@page/welcome/types/welcome.types';
import { IManager } from '@store/modules/managers/interfaces/IManager';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';

import { WelcomePageImports } from './imports/welcome-page.imports';
import { WelcomePageProviders } from './providers/welcome-page.providers';

@UntilDestroy()
@Component({
    selector: 'ng-welcome-page',
    templateUrl: './welcome-page.component.html',
    styleUrls: ['./welcome-page.component.scss'],
    imports: WelcomePageImports,
    providers: WelcomePageProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomePageComponent implements OnInit, OnInitActionsListener, OnDestroy {
  private rootStore: Store<RootStore> = useRootStore();
  protected merchant: Signal<IMerchant> = this.rootStore.accountMerchant;

  public manager$: Observable<IManager> = this.dataService.getStream('manager$');

  public steps$: Observable<IWelcomeStep[]> = this.dataService.getStream('steps$');

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: WelcomeDataService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TWelcomeDataActions) => {
        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.dataService.getAccountManager();
    this.dataService.getSteps();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  public get isAllLoading(): boolean {
    const merchant: IMerchant = this.rootStore.store.get('accountMerchant');

    const manager: IManager = this.dataService.getStreamValue('manager$');
    const steps: IWelcomeStep[] = this.dataService.getStreamValue('steps$');
    const isSomeLoading: boolean = [merchant, manager, steps].includes(null);

    return !isSomeLoading;
  }
}
