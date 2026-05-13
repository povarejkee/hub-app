import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Inject,
  inject,
  OnInit,
} from '@angular/core';
import { pickControlErrors } from '@core/managers/helpers/pick-controll-error.helper';
import { OnInitErrorPicker } from '@core/managers/interfaces/hooks/OnInitErrorPicker';
import { AUTH_SERVICE } from '@core/modules/auth/inject/auth.injection';
import { IAuthService } from '@core/modules/auth/interfaces/IAuthService';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { MyMerchantsDataService } from '@page/my-merchants/services/my-merchants.data.service';
import { MyMerchantsViewService } from '@page/my-merchants/services/my-merchants.view.service';
import { MyMerchantsDataFlags } from '@page/my-merchants/states/my-merchants.data.flags';
import { MyMerchantsViewFlags } from '@page/my-merchants/states/my-merchants.view.flags';
import { TMyMerchantsActions } from '@page/my-merchants/types/my-merchants.types';
import { InviteLink } from '@store/modules/merchants/interfaces/InviteLink';
import { IReseller } from '@store/modules/merchants/interfaces/IReseller';
import { IResellerSave } from '@store/modules/merchants/interfaces/IResellerSave';
import { Observable } from 'rxjs';

import { MyMerchantsTableImports } from './imports/my-merchants-table.imports';

@UntilDestroy()
@Component({
  selector: 'ng-my-merchants-table',
  templateUrl: './my-merchants-table.component.html',
  styleUrls: ['./my-merchants-table.component.scss'],
  imports: MyMerchantsTableImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyMerchantsTableComponent
  implements OnInit, OnInitActionsListener, OnInitErrorsListener, OnInitErrorPicker
{
  private readonly alerts: AlertService = inject(AlertService);
  public readonly merchants$: TableRowsRequest$<IReseller> = this.dataService.getResellers();
  public readonly inviteLink$: Observable<InviteLink> = this.dataService.getStream('inviteLink$');
  public readonly columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);

  public readonly dataFlags: MyMerchantsDataFlags = this.dataService.getFullState('flags');
  public readonly viewFlags: MyMerchantsViewFlags = this.viewService.getFullState('flags');

  constructor(
    private cdr: ChangeDetectorRef,
    private confirmService: ConfirmService,
    @Inject(AUTH_SERVICE) public authService: IAuthService,
    private dataService: MyMerchantsDataService,
    public viewService: MyMerchantsViewService,
  ) {}

  ngOnInit(): void {
    this.dataService.getResellerInviteLink();
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMyMerchantsActions) => {
        switch (action.type) {
          case 'invite-reseller': {
            this.afterInviteMerchant();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ type }) => {
        switch (type) {
          case 'error-invite-reseller': {
            this.afterInviteMerchantError();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  public pickFormControlErrors(formControlName: string): Observable<string[]> {
    return pickControlErrors(this.dataService, formControlName);
  }

  public async manualRegistration(): Promise<void> {
    const isRedirectToRegistration: boolean = await this.confirmService.confirm({
      title: 'Log out and return to the registration form?',
      subtitle: '',
      loading: { primary: true },
      buttons: {
        primary: ['Log out', 'logout'],
        secondary: ['Cancel'],
      },
    });

    if (isRedirectToRegistration) {
      const { url }: InviteLink = this.dataService.getStreamValue('inviteLink$');

      this.authService.logout({ postLogoutRedirectUri: url });
    }
  }

  public inviteMerchant(candidate: IResellerSave): void {
    this.dataService.addReseller(candidate);
  }

  public afterInviteMerchant(): void {
    this.viewService.setState('flags', 'isShowInviteMerchantModal', false);
    this.alerts.open('Merchant invited');
  }

  public afterInviteMerchantError(): void {
    this.dataService.setState('flags', 'isSavedReseller', false);
  }
}
