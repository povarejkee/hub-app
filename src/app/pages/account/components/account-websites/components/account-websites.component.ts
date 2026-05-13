import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Inject,
  inject,
  OnDestroy,
  Signal,
  signal,
  TemplateRef,
  ViewChild,
  WritableSignal,
} from '@angular/core';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { IWebsite } from '@core/interfaces/IWebsite';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { getControlErrorMessages } from '@core/modules/form/handlers/form.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { AddWebsiteFormComponent } from '@core/ui/add-website-form/components/add-website-form.component';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { ITableConfig } from '@core/ui/table-v2/interfaces/ITableInfo';
import { TableRowsRequestV2$ } from '@core/ui/table-v2/types/table-v2.types';
import { WA_IS_TOUCH } from '@ng-web-apis/platform';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { StringLimitPipe } from '@noda-lib/utils/pipes';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountDataService } from '@page/account/services/account.data.service';
import { AccountViewService } from '@page/account/services/account.view.service';
import { AccountDataFlags } from '@page/account/states/account.data.flags';
import { AccountViewState } from '@page/account/states/account.view.state';
import { TAccountActionError } from '@page/account/types/account.types';
import { isBlockedMerchant } from '@store/modules/merchants/handlers/merchants.handlers';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';

import { AccountWebsitesComponentImports } from '../imports/account-websites.imports';
import { AccountWebsitesComponentProviders } from '../providers/account-websites.providers';

@UntilDestroy()
@Component({
    selector: 'ng-account-websites',
    templateUrl: './account-websites.component.html',
    styleUrls: ['./account-websites.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: AccountWebsitesComponentImports,
    providers: AccountWebsitesComponentProviders
})
export class AccountWebsitesComponent
  implements OnDestroy, OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  protected readonly websites$: TableRowsRequestV2$<IWebsite> = this.dataService.getWebsites();

  private rootStore: Store<RootStore> = useRootStore();
  protected readonly merchant: IMerchant = this.rootStore.store.get('accountMerchant');

  protected readonly tableConfig: ITableConfig = this.viewService.getDataFromDB([
    'websites',
    'table',
  ]);
  protected readonly isBlockedMerchant: Signal<boolean> = signal(isBlockedMerchant(this.merchant));
  protected activeSite: WritableSignal<IWebsite> = signal(null);

  protected readonly dataFlags: AccountDataFlags = this.dataService.getFullState('flags');
  protected readonly viewState: AccountViewState = this.viewService.getFullState('state');

  @ViewChild('tableRef', { read: TableV2Component })
  private tableRef: TableV2Component<IWebsite>;

  @ViewChild('urlCellTpl', { read: TemplateRef })
  private urlCellTpl: TemplateRef<any>;

  @ViewChild('idCellTpl', { read: TemplateRef })
  private idCellTpl: TemplateRef<any>;

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private defaultCellTpl: TemplateRef<any>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  private statusCellTpl: TemplateRef<any>;

  @ViewChild('actionCellTpl', { read: TemplateRef })
  private actionCellTpl: TemplateRef<any>;

  @ViewChild('addWebsiteForm')
  private addWebsiteForm: AddWebsiteFormComponent;

  @ViewChild('modal') private modal: ModalV2Component;

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: AccountDataService,
    private viewService: AccountViewService,
    private confirmService: ConfirmService,
    private stringLimitPipe: StringLimitPipe,
    @Inject(WA_IS_TOUCH) private isTouchDevice: Signal<boolean>,
  ) {}

  @Initialize()
  initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'add-website': {
            this.afterAddWebsite(action.payload);
            break;
          }

          case 'delete-website': {
            this.afterDeleteWebsite(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ error, type }: TAccountActionError) => {
        switch (type) {
          case 'error-add-website': {
            this.afterAddWebsiteError(error);
            break;
          }

          case 'error-delete-website': {
            this.afterDeleteWebsiteError(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  protected openModal(row: IWebsite): void {
    this.activeSite.set(row);
    this.modal.open();
  }

  @Bind()
  protected closeModal(): void {
    this.modal.close();
    this.activeSite.set(null);
  }

  ngOnDestroy(): void {
    this.dataService.unsubscribeByTypes(['get-merchant']);
  }

  private afterAddWebsite(website: IWebsite): void {
    this.tableRef.addRow(website);
    this.addWebsiteForm?.reset();
  }

  private afterDeleteWebsite({ id }: IWebsite): void {
    this.tableRef.updateRows((rows: IWebsite[]) => {
      const websites: IWebsite[] = rows.filter(row => row.id !== id);

      return websites;
    });

    this.confirmService.hidePopup();
  }

  private afterAddWebsiteError(error: HttpErrorResponse): void {
    const merchantsErrors: string[] = getControlErrorMessages(error, 'Merchant');

    if (merchantsErrors.length) {
      const alertText: string = merchantsErrors.join(', \n');

      this.alerts.open(alertText, 'error');
    }

    this.addWebsiteForm?.initializeAsyncErrors(error);
    this.dataService.setState('flags', 'isWebsiteLoading', false);
  }

  private afterDeleteWebsiteError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.alerts.open(alertText, 'error');
    this.confirmService.hidePopup();
  }

  protected getCellTemplate(prop: string): TemplateRef<any> | null {
    switch (prop) {
      case 'url': {
        return this.urlCellTpl;
      }

      case 'systemId': {
        return this.idCellTpl;
      }

      case 'status': {
        return this.statusCellTpl;
      }

      case 'actions': {
        return this.actionCellTpl;
      }

      default: {
        return this.defaultCellTpl;
      }
    }
  }

  protected addWebsite(website: IWebsite): void {
    this.dataService.addWebsite(website);
  }

  protected async deleteWebsite(e: Event, website: IWebsite): Promise<void> {
    e.stopPropagation();

    const isCanDelete: boolean = await this.confirmService.confirm({
      title: `Remove ${this.stringLimitPipe.transform(website.url, 25)} from Noda?`,
      subtitle: '',
      loading: { primary: true },
      buttons: {
        primary: ['Remove', 'delete'],
        secondary: ['Cancel'],
      },
      size: 'l',
    });

    if (isCanDelete) {
      this.dataService.deleteWebsite(website);
    }
  }

  protected openWebsite(e: MouseEvent): void {
    if (this.isTouchDevice()) {
      e.preventDefault();

      return;
    }

    e.stopPropagation();
  }
}
