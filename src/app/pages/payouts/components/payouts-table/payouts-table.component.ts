import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
  Signal,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { SignalRService } from '@core/api/signalr/signalr.service';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { PayoutsDataService } from '@page/payouts/services/payouts.data.service';
import { PayoutsViewService } from '@page/payouts/services/payouts.view.service';
import { PayoutsDataFlags } from '@page/payouts/states/payouts.data.flags';
import { PayoutsViewFlags } from '@page/payouts/states/payouts.view.flags';
import { TReportSignalRAction } from '@page/reports/types/reports.types';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IPayout } from '@store/modules/payouts/interfaces/IPayout';
import { IPayoutsBalance } from '@store/modules/payouts/interfaces/IPayoutsBalance';
import { TPayoutsQuery } from '@store/modules/payouts/types/payouts.store.types';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';

import { PayoutsTableImports } from './imports/payouts-table.imports';

@UntilDestroy()
@Component({
    selector: 'ng-payouts-table',
    templateUrl: './payouts-table.component.html',
    styleUrls: ['./payouts-table.component.scss'],
    imports: PayoutsTableImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PayoutsTableComponent implements OnInit, OnDestroy {
  private readonly alerts: AlertService = inject(AlertService);

  private rootStore: Store<RootStore> = useRootStore();
  public merchant: Signal<IMerchant> = this.rootStore.accountMerchant;

  public payouts$: TableRowsRequest$ = this.dataService.getPayouts();
  public payoutsBalance$: Observable<IPayoutsBalance> =
    this.dataService.getStream('payoutsBalance$');

  public columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);

  public viewFlags: PayoutsViewFlags = this.viewService.getFullState('flags');
  public dataFlags: PayoutsDataFlags = this.dataService.getFullState('flags');

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private defaultCellTpl: TemplateRef<null>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  private statusCellTpl: TemplateRef<null>;

  @ViewChild('methodCellTpl', { read: TemplateRef })
  private methodCellTpl: TemplateRef<null>;

  @ViewChild('tableRef', { read: TableComponent })
  private $tableRef: TableComponent;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    private dataService: PayoutsDataService,
    private viewService: PayoutsViewService,
    private signalRService: SignalRService<TReportSignalRAction>,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(({ type }) => {
        switch (type) {
          case 'generate-report': {
            this.afterGenerateReport();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  initSignalRActionsListener(): void {
    const actions: Array<TReportSignalRAction['type']> = this.viewService.getDataFromDB([
      'table',
      'signalr-actions',
    ]);

    this.signalRService
      .on(actions)
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'report_completed':
            this.afterReportCompleted();
            break;
          case 'report_failed':
            this.afterReportFailed();
            break;
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ type, error }) => {
        switch (type) {
          case 'error-generate-report':
            this.afterGenerateReportError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.dataService.getPayoutsBalance();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  private afterGenerateReport(): void {
    this.alerts.open('Report in progress');
  }

  private afterGenerateReportError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.dataService.setState('flags', 'isGeneratingReport', false);
    this.alerts.open(alertText, 'error');
  }

  public getCellTemplate(type: string): TemplateRef<null> {
    switch (type) {
      case 'status': {
        return this.statusCellTpl;
      }
      case 'method': {
        return this.methodCellTpl;
      }
      default: {
        return this.defaultCellTpl;
      }
    }
  }

  public toggleInstructionModal(): void {
    this.viewService.setState('flags', 'isShowInstruction', !this.viewFlags.isShowInstruction);
  }

  public generateReport(): void {
    const query = this.$tableRef.getCurrentQuery() as TPayoutsQuery;

    this.dataService.generateReport(query);
  }

  public isDisabledGenerateReport(): boolean {
    const rows: IPaginationData<IPayout> = this.$tableRef?.getRows<IPayout>();
    const isEmptyRows: boolean = rows && rows.totalItems === 0;

    return isEmptyRows;
  }

  private afterReportCompleted(): void {
    this.dataService.setState('flags', 'isGeneratingReport', false);
    this.router.navigateByUrl('/reports');
  }

  private afterReportFailed(): void {
    this.dataService.setState('flags', 'isGeneratingReport', false);
  }
}
