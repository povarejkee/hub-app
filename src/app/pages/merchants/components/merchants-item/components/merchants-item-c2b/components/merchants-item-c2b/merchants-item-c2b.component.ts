import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { MerchantsItemC2BFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-c2b/components/merchants-item-c2b-form/merchants-item-c2b-form.component';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { Observable } from 'rxjs';

import { MerchantsItemC2BDataService } from '../../services/merchants-item-c2b.data.service';
import { MerchantsItemC2BViewService } from '../../services/merchants-item-c2b.view.service';
import { MerchantsItemC2BViewState } from '../../states/merchants-item-c2b.view.state';
import {
  TMerchantsItemC2BDataAction,
  TMerchantsItemC2BViewStep,
} from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BImports } from './imports/merchants-item-c2b.imports';
import { MerchantsItemC2BProviders } from './providers/merchants-item-c2b.providers';

@UntilDestroy()
@Component({
    selector: 'ng-merchants-item-c2b',
    templateUrl: './merchants-item-c2b.component.html',
    styleUrls: ['./merchants-item-c2b.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: MerchantsItemC2BImports,
    providers: MerchantsItemC2BProviders,
})
export class MerchantsItemC2BComponent
  implements OnInit, OnInitActionsListener, OnDestroy, IDeactivateComponent
{
  public settings$: Observable<IAccountBankSettings> = this.dataService.getStream('settings$');

  public viewState: MerchantsItemC2BViewState = this.viewService.getFullState('state');

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  private deactivateRef$: DeactivateDirective;
  @ViewChild(MerchantsItemC2BFormComponent)
  private c2bFormComp$: MerchantsItemC2BFormComponent;

  constructor(
    private cdr: ChangeDetectorRef,
    private merchantsItemDataService: MerchantsItemDataService,
    private dataService: MerchantsItemC2BDataService,
    private viewService: MerchantsItemC2BViewService,
  ) {}

  ngOnInit(): void {
    const { id: merchantId }: IMerchant = this.merchantsItemDataService.getStreamValue('merchant$');

    this.dataService.getSettings(merchantId);
  }

  @Initialize()
  public initActionsListener(): void {
    this.initDataListeners();
    this.initViewListeners();
  }

  private initDataListeners(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMerchantsItemC2BDataAction): void => {
        switch (action.type) {
          case 'get-settings': {
            this.afterGetSettings(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  private initViewListeners(): void {
    this.viewService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((): void => {
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
    this.viewService.destroy();
  }

  public afterGetSettings(settings: IAccountBankSettings): void {
    const { value, helpRequested }: IAccountBankSettingsState = settings.state;

    switch (true) {
      case helpRequested: {
        this.changeStep('form');
        break;
      }
      case value === EnAccountBankSettingsValue.NotSet: {
        this.changeStep('start');
        break;
      }
      default: {
        this.changeStep('settings');
        break;
      }
    }
  }

  public changeStep(step: TMerchantsItemC2BViewStep): void {
    this.viewService.changeStep(step);
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  public get isDisabledDeactivate(): boolean {
    return this.c2bFormComp$?.isDisabledDeactivate;
  }
}
