import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountC2BCurrenciesComponent } from '@page/account/components/account-c2b/components/account-c2b-currencies/account-c2b-currencies.component';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { AccountBankSettings } from '@store/modules/account/models/AccountBankSettings.model';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';

import { AccountC2BDataService } from '../../services/account-c2b.data.service';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { AccountC2BDataFlags } from '../../states/account-c2b.data.flags';
import { AccountC2BViewState } from '../../states/account-c2b.view.state';
import { TAccountC2BDataActions, TAccountC2BStep } from '../../types/account-c2b.types';
import { AccountC2BPageImports } from './imports/account-c2b-page.imports';
import { AccountC2BPageProviders } from './providers/account-c2b-page.providers';

@UntilDestroy()
@Component({
  selector: 'ng-account-c2b-page',
  templateUrl: './account-c2b-page.component.html',
  styleUrls: ['./account-c2b-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: AccountC2BPageImports,
  providers: AccountC2BPageProviders,
})
export class AccountC2BPageComponent
  implements OnInit, OnInitActionsListener, OnDestroy, IDeactivateComponent
{
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private dataService: AccountC2BDataService = inject(AccountC2BDataService);
  private viewService: AccountC2BViewService = inject(AccountC2BViewService);

  private rootStore: Store<RootStore> = useRootStore();
  public merchant: IMerchant = this.rootStore.store.get('accountMerchant');

  public settings$: Observable<IAccountBankSettings> = this.dataService.getStream('settings$');

  public dataFlags: AccountC2BDataFlags = this.dataService.getFullState('flags');
  public viewState: AccountC2BViewState = this.viewService.getFullState('state');

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  private deactivateRef$: DeactivateDirective;
  @ViewChild(AccountC2BCurrenciesComponent)
  private c2bCurrenciesComp$: AccountC2BCurrenciesComponent;

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountC2BDataActions) => {
        switch (action.type) {
          case 'get-settings': {
            this.afterGetSettings(action.payload);
            break;
          }
          case 'send-c2b-help-request': {
            this.afterSendC2BRequest();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.dataService.getSettings();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
    this.viewService.destroy();
  }

  public changeStep(step: TAccountC2BStep): void {
    this.viewService.changeStep(step);
  }

  public afterGetSettings(settings: IAccountBankSettings): void {
    const { value, helpRequested }: IAccountBankSettingsState = settings.state;

    switch (true) {
      case helpRequested: {
        this.changeStep('waiting');
        break;
      }
      case value === EnAccountBankSettingsValue.NotSet: {
        this.changeStep('start');
        break;
      }
      case value === EnAccountBankSettingsValue.SettlementRequested: {
        this.changeStep('settlement');
        break;
      }

      default: {
        this.changeStep('settings');
      }
    }
  }

  private afterSendC2BRequest(): void {
    this.changeStep('waiting');
  }

  public sendHelpC2BRequest(): void {
    this.dataService.sendHelpC2BRequest();
  }

  public goToStart(): void {
    const settings: IAccountBankSettings = new AccountBankSettings();

    this.dataService.emitToStream('settings$', settings);
    this.changeStep('start');
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  public get isDisabledDeactivate(): boolean {
    return this.c2bCurrenciesComp$?.isDisabledDeactivate;
  }
}
