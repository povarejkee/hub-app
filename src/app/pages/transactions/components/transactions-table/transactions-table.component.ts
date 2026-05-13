import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { MatLegacySlideToggleChange as MatSlideToggleChange } from '@angular/material/legacy-slide-toggle';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { OnInitSignalRActionsListener } from '@core/api/signalr/interfaces/OnInitSignalRActionsListener.hook';
import { SignalRService } from '@core/api/signalr/signalr.service';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableComponent } from '@core/ui/table/components/table/table.component';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { getQueryParam } from '@noda-lib/utils/http';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { TReportSignalRAction } from '@page/reports/types/reports.types';
import { TransactionsDataState } from '@page/transactions/states/transactions.data.state';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { ITransactionDetailsResponse } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { TransactionsQuery } from '@store/modules/transactions/types/transactions.store.types';
import { Observable } from 'rxjs';

import { TransactionsDataService } from '../../services/transactions.data.service';
import { TransactionsViewService } from '../../services/transactions.view.service';
import { TransactionsDataFlags } from '../../states/transactions.data.flags';
import { TransactionsViewFlags } from '../../states/transactions.view.flags';
import { TransactionsItemComponent } from '../transactions-item/transactions-item.component';
import { TransactionsTableImports } from './imports/transactions-table.imports';

@UntilDestroy()
@Component({
    selector: 'ng-transactions-table',
    templateUrl: './transactions-table.component.html',
    styleUrls: ['./transactions-table.component.scss'],
    imports: TransactionsTableImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionsTableComponent
  implements
    OnInit,
    AfterViewInit,
    OnDestroy,
    OnInitActionsListener,
    OnInitErrorsListener,
    OnInitSignalRActionsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  public transactions$: TableRowsRequest$<ITransaction> = this.dataService.getTransactions();

  public transaction$: Observable<ITransactionDetailsResponse> =
    this.dataService.getStream('transaction$');

  public columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);
  public generateReportHint: string = this.viewService.getDataFromDB([
    'hints',
    'generate-report',
  ]);

  public dataFlags: TransactionsDataFlags = this.dataService.getFullState('flags');
  public dataState: TransactionsDataState = this.dataService.getFullState('state');

  public viewFlags: TransactionsViewFlags = this.viewService.getFullState('flags');

  @ViewChild('transactionItemRef', { read: TransactionsItemComponent })
  public $transactionItemRef: TransactionsItemComponent;

  @ViewChild('tableRef', { read: TableComponent })
  private $tableRef: TableComponent;

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private $defaultCellTpl: TemplateRef<null>;

  @ViewChild('methodCellTpl', { read: TemplateRef })
  private $methodCellTpl: TemplateRef<null>;

  @ViewChild('statusCellTpl', { read: TemplateRef })
  private $statusCellTpl: TemplateRef<null>;

  @ViewChild('countryTpl', { read: TemplateRef })
  private $countryTpl: TemplateRef<null>;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    private dataService: TransactionsDataService,
    public viewService: TransactionsViewService,
    private signalRService: SignalRService<TReportSignalRAction>,
    private activatedRoute: ActivatedRoute,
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
          case 'error-get-by-id':
            this.afterGetTransactionError(error);
            break;

          case 'error-generate-report':
            this.afterGenerateReportError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initTableQueryListener();
  }

  ngAfterViewInit(): void {
    this.dataService.setState('flags', 'isTest', JSON.parse(getQueryParam('isTest')));
  }

  ngOnDestroy(): void {
    this.dataService.resetStreams(['transaction$']);
  }

  private initTableQueryListener(): void {
    this.activatedRoute.queryParams.pipe(untilDestroyed(this)).subscribe(() => {
      this.dataService.setState('flags', 'isGeneratingReport', false);
    });
  }

  private afterGetTransactionError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.alerts.open(alertText, 'error');
    this.viewService.setState('flags', 'isShowItemModal', false);
    this.dataService.setState('flags', 'isLoadingTransaction', false);
  }

  private afterGenerateReportError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    switch (error.status) {
      case HttpStatusCode.BadRequest:
        this.alerts.open(alertText, 'warning', { autoClose: 10000 });
        break;

      default:
        this.alerts.open(alertText, 'error');
    }

    console.warn(HttpStatusCode.NotFound);

    this.dataService.setState('flags', 'isGeneratingReport', false);
  }

  public setTestMode(isTest: boolean | null): void {
    this.dataService.setState('flags', 'isTest', isTest);

    this.$tableRef.setParams({ isTest });
  }

  public setShowNotAttemptedTransactions({
    checked: showNotAttemptedTransactions,
  }: MatSlideToggleChange): void {
    if (showNotAttemptedTransactions) {
      this.$tableRef.setParams({ showNotAttemptedTransactions });
    } else {
      const clearedParams: Params = {
        ...this.$tableRef.getCurrentQuery(),
        showNotAttemptedTransactions: null,
      };

      this.$tableRef.setParams(clearedParams);
    }
  }

  public getCellTemplate(columnName: string): TemplateRef<any> {
    switch (columnName) {
      case 'status': {
        return this.$statusCellTpl;
      }
      case 'country': {
        return this.$countryTpl;
      }
      case 'method': {
        return this.$methodCellTpl;
      }
      default: {
        return this.$defaultCellTpl;
      }
    }
  }

  public getTransaction(transaction: ITransaction): void {
    const isTest: boolean = this.$tableRef.getQueryItem('isTest');

    if (!this.dataFlags.isLoadingTransaction) {
      this.viewService.setState('flags', 'isShowItemModal', true);
      this.dataService.getTransactionById(transaction.originalPaymentId, isTest);
      this.dataService.getTrackingStatuses(transaction.originalPaymentId, isTest);
    }
  }

  public closeTransactionModal(): void {
    this.dataService.resetStreams(['transaction$']);
    this.viewService.setState('flags', 'isShowItemModal', false);
  }

  public isDisabledGenerateReport(): boolean {
    const rows: IPaginationData<ITransaction> = this.$tableRef?.getRows<ITransaction>();
    const isEmptyRows: boolean = rows && rows.items.length === 0;

    return isEmptyRows;
  }

  public generateReport(): void {
    const query = this.$tableRef.getCurrentQuery() as TransactionsQuery;

    this.dataService.generateReport(query);
  }

  public refresh(): void {
    this.$tableRef.forceFetch();
  }

  private afterGenerateReport(): void {
    this.alerts.open('Report in progress');
  }

  private afterReportCompleted(): void {
    this.dataService.setState('flags', 'isGeneratingReport', false);
    this.router.navigateByUrl('/reports');
  }

  private afterReportFailed(): void {
    this.dataService.setState('flags', 'isGeneratingReport', false);
  }
}
