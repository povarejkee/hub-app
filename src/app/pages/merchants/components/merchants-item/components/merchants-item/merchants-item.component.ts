import { HttpStatusCode } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  Inject,
  inject,
  OnDestroy,
  OnInit,
  Signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { IOption } from '@core/interfaces/IOption';
import { IRejectReason } from '@core/interfaces/IRejectReason';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { Initialize } from '@noda-lib/utils/decorators';
import { isEqual } from '@noda-lib/utils/handlers';
import { TWindowDocument, WINDOW } from '@noda-lib/utils/injection';
import {
  OnInitActionsListener,
  OnInitErrorsListener,
  RequestError,
  TErrorEvent,
  TSignalState,
} from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { MerchantsItemDataState } from '@page/merchants/components/merchants-item/states/merchants-item.data.state';
import { MerchantsItemViewState } from '@page/merchants/components/merchants-item/states/merchants-item.view.state';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantEditDocument } from '@store/modules/merchants/interfaces/IMerchantEditDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { TUserRole } from '@store/modules/users/types/users.types';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemDataService } from '../../services/merchants-item.data.service';
import { MerchantsItemViewService } from '../../services/merchants-item.view.service';
import { MerchantsItemDataFlags } from '../../states/merchants-item.data.flags';
import {
  TDocumentForm,
  TFilterMerchantOptionsFunction,
  TMerchantItemActions,
  TMerchantItemActionsError,
} from '../../types/merchants-item.types';
import { MerchantsItemImports } from './imports/merchants-item.imports';

@Component({
  selector: 'ng-merchants-item',
  templateUrl: './merchants-item.component.html',
  styleUrls: ['./merchants-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: MerchantsItemImports,
})
export class MerchantsItemComponent
  implements OnInit, OnDestroy, OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);

  public readonly dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');
  public readonly viewState: TSignalState<MerchantsItemViewState> =
    this.viewService.getFullSignalState('state');
  public readonly dataState: TSignalState<MerchantsItemDataState> =
    this.dataService.getFullSignalState('state');

  private readonly options: IOption<['title', 'url']>[] = this.viewService.getDataFromDB([
    'item',
    'navigation',
    'options',
  ]);

  private rootStore: Store<RootStore> = useRootStore();
  private user: Signal<IUser> = this.rootStore.user;
  protected merchant: Signal<IMerchant> = this.rootStore.merchant;

  protected navOptions: Signal<IOption<['title', 'url']>[]> = computed(() => {
    const currentUser: IUser = this.user();

    if (!currentUser && !this.merchant()) return [];

    return this.getNavOptions(currentUser);
  });

  constructor(
    @Inject(WINDOW) private window: TWindowDocument,
    private cdr: ChangeDetectorRef,
    public router: Router,
    private activatedRoute: ActivatedRoute,
    public dataService: MerchantsItemDataService,
    public viewService: MerchantsItemViewService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((): void => {
        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((error: TMerchantItemActionsError): void => {
        switch (error.type) {
          case 'error-get-merchant': {
            this.afterGetErrorMerchant(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.getMerchant();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  private getNavOptions(currentUser: IUser): IOption<['title', 'url']>[] {
    const userRole: TUserRole = EnUserRole[currentUser.role] as TUserRole;
    const options: IOption<['title', 'url']>[] = this.options;
    const excludedRolesOptions: Record<TUserRole, string[] | TFilterMerchantOptionsFunction> =
      this.viewService.getDataFromDB(['item', 'navigation', 'excludedRolesOptions']);
    const filter: string[] | TFilterMerchantOptionsFunction = excludedRolesOptions[userRole];

    if (!filter) return options;

    if (Array.isArray(filter)) {
      return options.filter(o => !filter.includes(o.params.url));
    }

    return filter(options, this.rootStore);
  }

  public get isShowLegalDocsActions(): boolean {
    const url: URL = new URL(this.window.location.href);

    return url.pathname.endsWith('/legal-docs');
  }

  public get isShowHeader(): boolean {
    const url: URL = new URL(this.window.location.href);

    return !url.pathname.includes('/contract/');
  }

  private getMerchant(): void {
    const { id }: Params = this.activatedRoute.snapshot.params;

    this.dataService.getMerchantById(id);
  }

  private afterGetErrorMerchant({
    error,
  }: RequestError<TErrorEvent<TMerchantItemActions['type']>, any>): void {
    switch (error.status) {
      case HttpStatusCode.NotFound: {
        this.alerts.open('Merchant not found', 'error');
        this.router.navigateByUrl('/');
        break;
      }

      case HttpStatusCode.Forbidden: {
        const errorTitle: string = error.error.title;
        const isDifferentMerchant: boolean = isEqual(
          errorTitle,
          'The merchant has a different manager',
        );

        if (isDifferentMerchant) {
          this.alerts.open(errorTitle, 'error');
          this.router.navigateByUrl('/merchants-list');
        }

        break;
      }
    }
  }

  public showAddRequestModal(): void {
    this.viewService.setSignalState('state', 'showModalType', 'add');
  }

  public goToContractData(): void {
    const { id: merchantId }: IMerchant = this.merchant();

    this.router.navigate(['merchants-list', merchantId, 'contract']);
  }

  protected editDocumentModel(
    document: IMerchantEditDocument | IRejectReason,
    formType: TDocumentForm,
  ): void {
    switch (formType) {
      case 'application': {
        this.dataService.changeApplicationRejectReason(document as IRejectReason);
        break;
      }
      default: {
        this.dataService.editDocumentModal(document as IMerchantEditDocument, formType);
      }
    }
  }

  protected declineDocumentModal(
    document: IMerchantSetDocumentStatus | IRejectReason,
    formType: TDocumentForm,
  ): void {
    switch (formType) {
      case 'application': {
        this.dataService.rejectApplication(document as IRejectReason);
        break;
      }
      default: {
        this.dataService.declineDocumentModal(document as IMerchantSetDocumentStatus, formType);
      }
    }
  }
}
