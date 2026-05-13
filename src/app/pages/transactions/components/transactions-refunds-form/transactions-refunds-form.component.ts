import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { TEnumKeys } from '@noda-lib/utils/types';
import { EnTransactionRefundLimits } from '@page/transactions/enums/transactions.enums';
import { ITransactionCreateRefund } from '@store/modules/transactions/interfaces/ITransactionCreateRefund';

import { TransactionsRefundsFormImports } from './imports/transactions-refunds-form.imports';

@Component({
    selector: 'ng-transactions-refunds-form',
    templateUrl: './transactions-refunds-form.component.html',
    styleUrls: ['./transactions-refunds-form.component.scss'],
    imports: TransactionsRefundsFormImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TransactionsRefundsFormComponent implements OnInit {
  public form: UntypedFormGroup;

  @Input('maxAmount') public maxAmount: number = this.getLimit('AMOUNT_MIN');
  @Input('loading') public loading: boolean = false;

  @Output('save') private _save = new EventEmitter<ITransactionCreateRefund>();
  @Output('cancel') private _cancel = new EventEmitter<void>();

  @ViewChild('deactivateRef', { read: DeactivateDirective })
  public deactivateRef$: DeactivateDirective;

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      amount: [this.maxAmount, [Validators.required]],
      reason: [null],
    });
  }

  public getLimit(prop: TEnumKeys<typeof EnTransactionRefundLimits>): number {
    return EnTransactionRefundLimits[prop];
  }

  public canDeactivate(): Promise<boolean> {
    return this.deactivateRef$.canDeactivate();
  }

  public get isCanDeactivate(): boolean {
    return this.loading || !this.form.pristine;
  }

  public cancel(): void {
    this._cancel.emit();
  }

  public reset(): void {
    this.form.reset();
    this.form.markAsPristine();
  }

  public save(): void {
    this._save.emit(this.form.value);
  }
}
