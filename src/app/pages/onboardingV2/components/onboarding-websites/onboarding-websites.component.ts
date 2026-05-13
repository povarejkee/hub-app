import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  OnDestroy,
  OnInit,
  Signal,
  signal,
  TemplateRef,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { getHintForTruncText } from '@core/handlers/hint.handlers';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { IWebsite } from '@core/interfaces/IWebsite';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { getControlErrorMessages } from '@core/modules/form/handlers/form.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { AddWebsiteFormComponent } from '@core/ui/add-website-form/components/add-website-form.component';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { ITableConfig } from '@core/ui/table-v2/interfaces/ITableInfo';
import { TableRowsRequestV2$ } from '@core/ui/table-v2/types/table-v2.types';
import { WA_IS_TOUCH } from '@ng-web-apis/platform';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { GetRequest } from '@noda-lib/utils/http';
import {
  OnInitActionsListener,
  OnInitErrorsListener,
  TSignalState,
} from '@noda-lib/utils/managers';
import { StringLimitPipe } from '@noda-lib/utils/pipes';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { EnStepName, EnStepStatus } from '@page/onboardingV2/enums/onboarding.enum';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnBoardingV2ViewService } from '@page/onboardingV2/services/onboarding.view.service';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import { TOnboardingV2Actions, TOnboardingV2ActionsError } from '@page/onboardingV2/types';
import { isBlockedMerchant } from '@store/modules/merchants/handlers/merchants.handlers';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import {
  IOnboarding,
  IOnboardingWebsite,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { TStep } from '@store/modules/onboardingV2/types';
import { RootStore } from '@store/store/classes/Store.model';
import { RootApiHub } from 'src/app/api';

import { OnboardingWebsitesComponentImports } from './imports';
import { OnboardingWebsitesComponentProviders } from './providers';

@Component({
  selector: 'ng-account-websites',
  templateUrl: './onboarding-websites.component.html',
  styleUrls: ['./onboarding-websites.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingWebsitesComponentImports,
  providers: OnboardingWebsitesComponentProviders,
})
export class OnboardingWebsitesComponent
  implements OnDestroy, OnInitActionsListener, OnInitErrorsListener, OnInit
{
  private readonly alerts: AlertService = inject(AlertService);
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly ds: OnBoardingV2DataService = inject(OnBoardingV2DataService);
  private readonly vs: OnBoardingV2ViewService = inject(OnBoardingV2ViewService);
  private readonly confirmService: ConfirmService = inject(ConfirmService);
  private readonly stringLimitPipe: StringLimitPipe = inject(StringLimitPipe);
  private readonly router: Router = inject(Router);
  private readonly isTouchDevice: Signal<boolean> = inject(WA_IS_TOUCH);
  private rootApiHub: RootApiHub = inject(RootApiHub);

  private rootStore: Store<RootStore> = useRootStore();

  protected readonly websites$: TableRowsRequestV2$<IWebsite> = this.ds.getWebsites();
  private readonly accountMerchant: Signal<IMerchant> = this.rootStore.accountMerchant;

  protected readonly tableConfig: ITableConfig = this.vs.getDataFromDB([
    'websites',
    'table',
  ]);
  protected proceedWithoutChangesConfirmOptions: TConfirmOptions = this.vs.getDataFromDB([
    'proceedWithoutChangesConfirmOptions',
  ]);

  protected readonly isBlockedMerchant: Signal<boolean> = computed(() =>
    isBlockedMerchant(this.accountMerchant()),
  );
  protected activeSite: WritableSignal<IWebsite> = signal(null);

  protected readonly dataFlags: TSignalState<OnboardingV2DataFlags> =
    this.ds.getFullSignalState('flags');

  protected onboarding: GetRequest<IOnboarding> = this.rootApiHub.onboarding$;

  protected isWebsitesStepCompleted: Signal<boolean> = computed(() =>
    this.onboarding
      .value()
      .steps.some(
        (step: TStep) =>
          step.name === EnStepName.Websites && step.status === EnStepStatus.Completed,
      ),
  );

  private tableRef: Signal<TableV2Component<IWebsite>> = viewChild('tableRef', {
    read: TableV2Component,
  });
  private urlCellTpl: Signal<TemplateRef<any>> = viewChild('urlCellTpl', {
    read: TemplateRef,
  });
  private idCellTpl: Signal<TemplateRef<any>> = viewChild('idCellTpl', {
    read: TemplateRef,
  });
  private defaultCellTpl: Signal<TemplateRef<any>> = viewChild('defaultCellTpl', {
    read: TemplateRef,
  });
  private statusCellTpl: Signal<TemplateRef<any>> = viewChild('statusCellTpl', {
    read: TemplateRef,
  });
  private actionCellTpl: Signal<TemplateRef<any>> = viewChild('actionCellTpl', {
    read: TemplateRef,
  });
  protected addWebsiteForm: Signal<AddWebsiteFormComponent> = viewChild('addWebsiteForm', {
    read: AddWebsiteFormComponent,
  });
  private modal: Signal<ModalV2Component> = viewChild('modal', {
    read: ModalV2Component,
  });
  private $deactivateRef: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });

  @Initialize()
  public initActionsListener(): void {
    this.ds
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, payload }: TOnboardingV2Actions): void => {
        switch (type) {
          case 'add-website': {
            this.afterAddWebsite(payload);
            break;
          }

          case 'delete-website': {
            this.afterDeleteWebsite(payload);
            break;
          }

          case 'complete-website-step': {
            this.afterCompleteWebsiteStep(payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.ds
      .listenErrors()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ error, type }: TOnboardingV2ActionsError) => {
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
    this.modal().open();
  }

  @Bind()
  protected closeModal(): void {
    this.modal().close();
    this.activeSite.set(null);
  }

  ngOnInit(): void {
    if (!this.onboarding.loading()) {
      this.onboarding.reload();
    }
  }

  ngOnDestroy(): void {
    this.ds.unsubscribeByTypes(['add-website', 'delete-website']);
  }

  private afterAddWebsite({ onboardingInfo, ...website }: IOnboardingWebsite): void {
    this.tableRef().addRow(website);
    this.addWebsiteForm()?.reset();
    this.updateOnboardingStore(onboardingInfo);
  }

  private afterDeleteWebsite({ id, onboardingInfo }: IOnboardingWebsite): void {
    this.tableRef().updateRows((rows: IWebsite[]) => {
      const websites: IWebsite[] = rows.filter(row => row.id !== id);

      return websites;
    });

    this.confirmService.hidePopup();
    this.updateOnboardingStore(onboardingInfo);
  }

  private afterCompleteWebsiteStep(onboardingInfo: IOnboarding): void {
    this.updateOnboardingStore(onboardingInfo);
    this.navigateToFinalReview();
  }

  private afterAddWebsiteError(error: HttpErrorResponse): void {
    const merchantsErrors: string[] = getControlErrorMessages(error, 'Merchant');

    if (merchantsErrors.length) {
      const alertText: string = merchantsErrors.join(', \n');

      this.alerts.open(alertText, 'error');
    }

    this.addWebsiteForm()?.initializeAsyncErrors(error);
    this.ds.setSignalState('flags', 'isLoadingWebsite', false);
  }

  private afterDeleteWebsiteError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.alerts.open(alertText, 'error');
    this.confirmService.hidePopup();
  }

  protected getCellTemplate(prop: string): TemplateRef<any> | null {
    switch (prop) {
      case 'url': {
        return this.urlCellTpl();
      }

      case 'systemId': {
        return this.idCellTpl();
      }

      case 'status': {
        return this.statusCellTpl();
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
    this.ds.addWebsite(website);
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
      this.ds.deleteWebsite(website);
    }
  }

  protected openWebsite(e: MouseEvent): void {
    if (this.isTouchDevice()) {
      e.preventDefault();

      return;
    }

    e.stopPropagation();
  }

  protected getURLHint(urlContainer: HTMLElement, text: string): string | null {
    return getHintForTruncText(urlContainer, text);
  }

  protected async next(): Promise<void> {
    if (this.addWebsiteForm().isFormDirty) {
      const canDeactivate: boolean = await this.canDeactivate();

      if (!canDeactivate) {
        return;
      }

      this.addWebsiteForm().reset();
    }

    this.ds.completeWebsiteStep();
  }

  private navigateToFinalReview(): void {
    this.router.navigate(['onboarding/final-review']);
  }

  private updateOnboardingStore(onboardingInfo: IOnboarding): void {
    this.onboarding.value.set(onboardingInfo);
  }

  public async canDeactivate(): Promise<boolean> {
    return this.$deactivateRef()?.canDeactivate();
  }
}
