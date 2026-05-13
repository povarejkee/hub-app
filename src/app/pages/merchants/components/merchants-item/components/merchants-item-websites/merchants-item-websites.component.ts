import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  Inject,
  inject,
  OnDestroy,
  Signal,
  signal,
  TemplateRef,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { IWebsite } from '@core/interfaces/IWebsite';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { AddWebsiteFormComponent } from '@core/ui/add-website-form/components/add-website-form.component';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { SiteDetailsComponent } from '@core/ui/site-details/site-details.component';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { ITableConfig } from '@core/ui/table-v2/interfaces/ITableInfo';
import { TableRowsRequestV2$ } from '@core/ui/table-v2/types/table-v2.types';
import { WA_IS_TOUCH } from '@ng-web-apis/platform';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import {
  OnInitActionsListener,
  OnInitErrorsListener,
  TSignalState,
} from '@noda-lib/utils/managers';
import { StringLimitPipe } from '@noda-lib/utils/pipes';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { MerchantsItemDataFlags } from '@page/merchants/components/merchants-item/states/merchants-item.data.flags';
import { MerchantsItemDataState } from '@page/merchants/components/merchants-item/states/merchants-item.data.state';
import { MerchantsItemViewState } from '@page/merchants/components/merchants-item/states/merchants-item.view.state';
import { isBlockedMerchant } from '@store/modules/merchants/handlers/merchants.handlers';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemDataService } from '../../services/merchants-item.data.service';
import { MerchantsItemViewService } from '../../services/merchants-item.view.service';
import { MerchantsItemWebsitesImports } from './imports/merchants-item-websites.imports';
import { MerchantsItemWebsitesProviders } from './providers/merchants-item-websites.providers';

@UntilDestroy()
@Component({
  selector: 'ng-merchants-item-websites',
  templateUrl: './merchants-item-websites.component.html',
  styleUrls: ['./merchants-item-websites.component.scss'],
  imports: MerchantsItemWebsitesImports,
  providers: MerchantsItemWebsitesProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemWebsitesComponent
  implements OnDestroy, OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  private rootStore: Store<RootStore> = useRootStore();
  private merchant: Signal<IMerchant> = this.rootStore.merchant;
  private user: Signal<IUser> = this.rootStore.user;

  private readonly isBlockedMerchant: Signal<boolean> = computed(() =>
    isBlockedMerchant(this.merchant()),
  );
  protected activeSite: WritableSignal<IWebsite> = signal(null);
  protected isEditable: Signal<boolean> = computed(() => {
    const { role }: IUser = this.user();
    const isSaleRole: boolean = role === EnUserRole.Sale;

    return !(this.isBlockedMerchant() && isSaleRole);
  });

  private isAdmin: Signal<boolean> = computed(() => {
    const { role }: IUser = this.user();

    return role === EnUserRole.Administrator;
  });
  protected readonly isEditDisabled: Signal<boolean> = computed(
    () => this.isBlockedMerchant() && !this.isAdmin(),
  );

  protected readonly tableConfig: ITableConfig = this.viewService.getDataFromDB([
    'item',
    'websites',
    'table',
  ]);
  protected readonly websites$: TableRowsRequestV2$<IWebsite> = this.dataService.getWebsites();

  protected readonly dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');
  protected readonly viewState: TSignalState<MerchantsItemViewState> =
    this.viewService.getFullSignalState('state');
  protected readonly dataState: TSignalState<MerchantsItemDataState> =
    this.dataService.getFullSignalState('state');

  private readonly $tableRef: Signal<TableV2Component<IWebsite>> = viewChild('tableRef');
  private readonly defaultCellTpl: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private readonly statusCellTpl: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private readonly idCellTpl: Signal<TemplateRef<any>> = viewChild('idCellTpl');
  private readonly actionCellTpl: Signal<TemplateRef<any>> = viewChild('actionCellTpl');
  private readonly commentCellTpl: Signal<TemplateRef<any>> = viewChild('commentCellTpl');
  private readonly urlCellTpl: Signal<TemplateRef<any>> = viewChild('urlCellTpl');

  private readonly addWebsiteForm: Signal<AddWebsiteFormComponent> = viewChild('addWebsiteForm');
  private readonly modal: Signal<ModalV2Component> = viewChild('modal');
  private readonly details: Signal<SiteDetailsComponent> = viewChild('details');

  constructor(
    private cdr: ChangeDetectorRef,
    public dataService: MerchantsItemDataService,
    private viewService: MerchantsItemViewService,
    private confirmService: ConfirmService,
    private stringLimitPipe: StringLimitPipe,
    @Inject(WA_IS_TOUCH) private isTouchDevice: Signal<boolean>,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'add-website': {
            this.afterAddWebsite(action.payload);
            break;
          }

          case 'update-website-status':
            this.afterUpdateWebsiteStatus(action.payload);
            break;

          case 'delete-website': {
            this.afterDeleteWebsite(action.payload);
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
      .subscribe(({ type, error }): void => {
        switch (type) {
          case 'error-add-website': {
            this.afterAddWebsiteError(error);
            break;
          }

          case 'error-delete-website':
            this.afterDeleteWebsiteError(error);
            break;

          case 'error-update-website-status':
            this.afterUpdateWebsiteStatusError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  protected openModal(row: IWebsite): void {
    this.activeSite.set(row);
    this.modal().open();
  }

  @Bind()
  protected async closeModal(): Promise<void> {
    if (!this.hasDetailsChanges) {
      this.closeModalAndCleanSite();

      return;
    }

    const confirmation: boolean = await this.confirmService.confirm();

    if (confirmation) {
      this.closeModalAndCleanSite();
    }
  }

  ngOnDestroy(): void {
    this.closeModalAndCleanSite();
  }

  private get hasDetailsChanges(): boolean {
    return this.details().hasChanges;
  }

  private closeModalAndCleanSite(): void {
    this.modal().close();
    this.activeSite.set(null);
  }

  protected getCellTemplate(columnDef: string): TemplateRef<null> {
    switch (columnDef) {
      case 'systemId': {
        return this.idCellTpl();
      }

      case 'url': {
        return this.urlCellTpl();
      }

      case 'status': {
        return this.statusCellTpl();
      }

      case 'comment': {
        return this.commentCellTpl();
      }

      case 'actions': {
        return this.actionCellTpl();
      }

      default: {
        return this.defaultCellTpl();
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

  private afterAddWebsite(website: IWebsite): void {
    this.$tableRef().addRow(website);
    this.addWebsiteForm()?.reset();
  }

  private afterUpdateWebsiteStatus(website: IWebsite): void {
    this.closeModalAndCleanSite();
    this.$tableRef().editRow(website, 'id');
    this.alerts.open('Website status has been changed');
  }

  private afterDeleteWebsite({ id }: IWebsite): void {
    this.$tableRef().updateRows((rows: IWebsite[]) => {
      const websites: IWebsite[] = rows.filter(row => row.id !== id);

      return websites;
    });

    this.confirmService.hidePopup();
  }

  private afterAddWebsiteError(error: HttpErrorResponse): void {
    this.addWebsiteForm()?.initializeAsyncErrors(error);
  }

  private afterUpdateWebsiteStatusError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.alerts.open(alertText, 'error');
  }

  private afterDeleteWebsiteError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.alerts.open(alertText, 'error');
    this.confirmService.hidePopup();
  }

  protected editWebsite(updatedSite: IWebsite): void {
    this.dataService.updateWebsiteStatus(updatedSite);
  }

  protected openWebsite(e: MouseEvent): void {
    if (this.isTouchDevice()) {
      e.preventDefault();

      return;
    }

    e.stopPropagation();
  }
}
