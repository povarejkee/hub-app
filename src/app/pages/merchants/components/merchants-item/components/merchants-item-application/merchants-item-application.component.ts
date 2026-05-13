import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  Signal,
  signal,
  TemplateRef,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EnApplicationStatus } from '@core/enums/application.enums';
import { IApplication } from '@core/interfaces/IApplication';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TableV2Component } from '@core/ui/table-v2/components/table/table.component';
import { ITableConfig } from '@core/ui/table-v2/interfaces/ITableInfo';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, TSignalState } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { MerchantsItemViewService } from '@page/merchants/components/merchants-item/services/merchants-item.view.service';
import { MerchantsItemDataFlags } from '@page/merchants/components/merchants-item/states/merchants-item.data.flags';
import { MerchantsItemDataState } from '@page/merchants/components/merchants-item/states/merchants-item.data.state';
import { MerchantsItemViewState } from '@page/merchants/components/merchants-item/states/merchants-item.view.state';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';

import { MerchantsItemApplicationImports } from './imports';

@Component({
  selector: 'ng-merchants-item-application',
  templateUrl: './merchants-item-application.component.html',
  styleUrls: ['./merchants-item-application.component.scss'],
  imports: MerchantsItemApplicationImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemApplicationComponent implements OnInitActionsListener, OnInit {
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly alerts: AlertService = inject(AlertService);
  private readonly confirmService: ConfirmService = inject(ConfirmService);
  private readonly viewService: MerchantsItemViewService = inject(MerchantsItemViewService);
  private readonly dataService: MerchantsItemDataService = inject(MerchantsItemDataService);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);

  private readonly rootStore: Store<RootStore> = useRootStore();

  protected readonly dataState: TSignalState<MerchantsItemDataState> =
    this.dataService.getFullSignalState('state');
  protected readonly dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');
  protected readonly viewState: TSignalState<MerchantsItemViewState> =
    this.viewService.getFullSignalState('state');

  protected readonly tableConfig: Signal<ITableConfig> = computed(() => {
    const isDocumentsApproved: boolean =
      this.application() && this.applicationItem()?.status === EnApplicationStatus.Approved;
    const isTableEmpty: boolean = !this.rows()?.length;
    const tableName: 'actions' | 'default' =
      isDocumentsApproved || !this.isAdmin() || this.isJuroHandled() || isTableEmpty
        ? 'default'
        : 'actions';

    return this.viewService.getDataFromDB([
      'item',
      'application',
      'table',
      tableName,
    ]);
  });
  protected readonly applicationItem: Signal<IApplication> = computed(() => this.application()[0]);
  protected readonly rows: Signal<IApplication[]> = computed(() => {
    if (!this.application().length) {
      return null;
    }

    const isDocumentExist: boolean = Boolean(
      this.applicationItem()?.juroUrl || this.applicationItem()?.file,
    );

    return isDocumentExist ? this.application() : [];
  });

  protected readonly application: WritableSignal<IApplication[]> = signal([]);

  protected readonly declineLoading: Signal<boolean> = computed(
    () => this.dataState.declinedDocument() === 'application',
  );
  protected readonly editLoading: Signal<boolean> = computed(
    () => this.dataState.editedDocument() === 'application',
  );
  protected readonly isReviewStatus: Signal<boolean> = computed(
    () => this.applicationItem()?.status === 'InReview',
  );
  protected readonly isRejectStatus: Signal<boolean> = computed(
    () => this.applicationItem()?.status === 'Rejected',
  );
  protected readonly isJuroHandled: Signal<boolean> = computed(() =>
    Boolean(this.applicationItem()?.juroUrl),
  );

  private readonly tableRef$: Signal<TableV2Component<IApplication>> = viewChild('tableRef');
  private readonly defaultCellTpl$: Signal<TemplateRef<any>> = viewChild('defaultCellTpl');
  private readonly statusCellTpl$: Signal<TemplateRef<any>> = viewChild('statusCellTpl');
  private readonly fileCellTpl$: Signal<TemplateRef<any>> = viewChild('fileCellTpl');
  private readonly actionsCellTpl$: Signal<TemplateRef<any>> = viewChild('actionsCellTpl');

  @Initialize()
  initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(action => {
        switch (action.type) {
          case 'reject-application': {
            this.afterReject(action.payload);
            break;
          }
          case 'approve-application': {
            this.afterApprove(action.payload);
            break;
          }
          case 'edit-application': {
            this.afterEdit(action.payload);
            break;
          }
          case 'get-application': {
            this.afterGetApplication(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.dataService.getMerchantApplication();
  }

  protected getCellTemplate(columnDef: string): TemplateRef<any> {
    switch (columnDef) {
      case 'status': {
        return this.statusCellTpl$();
      }
      case 'file': {
        return this.fileCellTpl$();
      }
      case 'actions': {
        return this.actionsCellTpl$();
      }
      default: {
        return this.defaultCellTpl$();
      }
    }
  }

  protected toggleDeclineModal(value: 'application'): void {
    this.viewService.toggleDeclineModal(value);
  }

  protected toggleEditModal(value: 'application'): void {
    this.viewService.toggleEditModal(value);
  }

  private afterReject(application: IApplication): void {
    this.application.set([application]);
    this.changeRows([application]);
    this.toggleDeclineModal(null);
    this.alerts.open('Document "Application" was rejected', 'success');
  }

  protected async approveApplication(): Promise<void> {
    const isApprove: boolean = await this.confirmService.confirm({
      title: 'Accept changes?',
      subtitle: '',
      isNegativeAction: false,
      buttons: {
        primary: ['Accept'],
        secondary: ['Cancel'],
      },
      loading: { primary: true },
    });

    if (isApprove) {
      this.dataService.approveApplication();
    }
  }

  private afterApprove(application: IApplication): void {
    this.changeRows([application]);
    this.application.set([application]);
    this.confirmService.hidePopup();
    this.alerts.open('Document "Application" is accepted', 'success');
  }

  private changeRows(application: IApplication[]): void {
    this.tableRef$().changeRows(application);
  }

  private afterEdit(application: IApplication): void {
    this.changeRows([application]);
    this.application.set([application]);
    this.toggleEditModal(null);
    this.alerts.open('Document "Application" has been edited', 'success');
  }

  private afterGetApplication(application: IApplication): void {
    this.application.set([application]);
  }

  private isAdmin(): boolean {
    const { role }: IUser = this.rootStore.user();

    return role === EnUserRole.Administrator;
  }
}
