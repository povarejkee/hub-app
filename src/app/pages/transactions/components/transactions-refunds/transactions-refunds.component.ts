import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input,
  InputSignal,
  OnDestroy,
  output,
  OutputEmitterRef,
  ViewChild,
} from '@angular/core';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { assign } from '@noda-lib/utils/handlers';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { TransactionsDB } from '@page/transactions/db/transactions.db';
import { TransactionsDataService } from '@page/transactions/services/transactions.data.service';
import { TransactionsViewService } from '@page/transactions/services/transactions.view.service';
import { TransactionsDataFlags } from '@page/transactions/states/transactions.data.flags';
import { TransactionsViewFlags } from '@page/transactions/states/transactions.view.flags';
import { ITransactionCreateRefund } from '@store/modules/transactions/interfaces/ITransactionCreateRefund';
import { ITransactionDetails } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';

import { TransactionsRefundsFormComponent } from '../transactions-refunds-form/transactions-refunds-form.component';
import { TransactionsRefundsTableComponent } from '../transactions-refunds-table/transactions-refunds-table.component';
import { TransactionsRefundsImports } from './imports/transactions-refunds.imports';

@UntilDestroy()
@Component({
  selector: 'ng-transactions-refunds',
  templateUrl: './transactions-refunds.component.html',
  styleUrls: ['./transactions-refunds.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: TransactionsRefundsImports,
})
export class TransactionsRefundsComponent implements OnInitActionsListener, OnDestroy {
  private readonly alerts: AlertService = inject(AlertService);

  public dataFlags: TransactionsDataFlags = this.dataService.getFullState('flags');
  public viewFlags: TransactionsViewFlags = this.viewService.getFullState('flags');

  protected readonly refundCreated: OutputEmitterRef<void> = output();
  protected readonly transaction: InputSignal<ITransactionDetails> = input<ITransactionDetails>();

  @ViewChild('refundsTableRef', { read: TransactionsRefundsTableComponent })
  public refundsTableRef: TransactionsRefundsTableComponent;
  @ViewChild('refundsFormRef', { read: TransactionsRefundsFormComponent })
  public refundsFormRef: TransactionsRefundsFormComponent;

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: TransactionsDataService,
    private viewService: TransactionsViewService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'create-refund': {
            this.afterCreateRefund(action.payload);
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
      .subscribe(({ type, error }) => {
        switch (type) {
          case 'error-create-refund': {
            this.afterErrorCreateRefund(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.showRefundsForm(false);
  }

  public async canDeactivate(): Promise<boolean> {
    return this.viewFlags.isShowRefundsForm
      ? this.refundsFormRef.canDeactivate()
      : Promise.resolve(true);
  }

  public calculateMaxAmount(): number {
    const { amount: transactionAmount } = this.transaction().paymentInfo;
    const refundsTotalAmount: number = this.refundsTableRef.getRefundsTotalAmount();
    const max: number = transactionAmount - refundsTotalAmount;
    const maxRounded: number = Number(max.toFixed(2));

    return maxRounded;
  }

  public showRefundsForm(isShow: boolean): void {
    this.viewService.setState('flags', 'isShowRefundsForm', isShow);
  }

  public createRefund(candidate: ITransactionCreateRefund): void {
    const { currency } = this.transaction().paymentInfo;

    this.dataService.setState('flags', 'isCreatingRefund', true);

    this.dataService.createRefund(assign(candidate, { currency }));
  }

  private afterCreateRefund(refund: ITransactionRefund): void {
    this.alerts.open('Refund added');
    this.refundsTableRef.addRefund(refund);
    this.refundsFormRef.reset();
    this.showRefundsForm(false);
    this.refundCreated.emit();
  }

  private afterErrorCreateRefund(error: HttpErrorResponse): void {
    const message: string =
      error.message || getDataFromDB(TransactionsDB, ['refunds', 'form', 'defaultErrorMessage']);

    this.alerts.open(message, 'error');
    this.dataService.setState('flags', 'isCreatingRefund', false);
  }
}
