import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  effect,
  EffectRef,
  input,
  InputSignal,
  OnInit,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { pickControlErrors } from '@core/managers/helpers/pick-controll-error.helper';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize, OnChange } from '@noda-lib/utils/decorators';
import { assign, deepCopy, excludeEmptyProps } from '@noda-lib/utils/handlers';
import { TSignalState } from '@noda-lib/utils/managers';
import { ReconciliationDataService } from '@page/reconciliation/services/reconciliation.data.service';
import { ReconciliationViewService } from '@page/reconciliation/services/reconciliation.view.service';
import { ReconciliationDataFlags } from '@page/reconciliation/states/reconciliation.data.flags';
import { ReconciliationViewState } from '@page/reconciliation/states/reconciliation.view.state';
import {
  TIdControlID,
  TReconciliationDataToMatchForm,
  TReconciliationOperationClassValue,
} from '@page/reconciliation/types/reconciliation.types';
import {
  EnReconciliationOperationClass,
  EnReconciliationStatus,
} from '@store/modules/reconciliation/enums/reconciliation.enums';
import { IGetMerchantInfoParams } from '@store/modules/reconciliation/interfaces/IGetMerchantInfoParams';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';
import { Observable } from 'rxjs';

import { ReconciliationItemDataToMatchImports } from './imports';

@UntilDestroy()
@Component({
  selector: 'ng-reconciliation-item-data-to-match',
  templateUrl: './reconciliation-item-data-to-match.component.html',
  styleUrls: ['./reconciliation-item-data-to-match.component.scss'],
  imports: ReconciliationItemDataToMatchImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReconciliationItemDataToMatchComponent implements OnInit {
  public form: FormGroup<TReconciliationDataToMatchForm>;

  protected readonly _reconciliation: InputSignal<IReconciliation> = input.required({
    alias: 'reconciliation',
  });

  protected initialData: WritableSignal<IReconciliation> = signal(null);

  protected readonly viewState: TSignalState<ReconciliationViewState> =
    this.viewService.getFullSignalState('state');
  protected readonly dataFlags: TSignalState<ReconciliationDataFlags> =
    this.dataService.getFullSignalState('flags');

  protected readonly pickTransactionIdControlErrors: Observable<string[]> = pickControlErrors(
    this.dataService,
    'NodaTransactionId',
  );
  protected readonly pickMerchantIdControlErrors: Observable<string[]> = pickControlErrors(
    this.dataService,
    'NodaTransactionId',
  );

  protected readonly statusOptions: SelectOption[] = this.viewService.getDataFromDB([
    'table',
    'modal',
    'dataToMatchForm',
    'statusOptions',
  ]);
  protected readonly reconciledStatusExceptionOptions: SelectOption[] =
    this.viewService.getDataFromDB([
      'table',
      'modal',
      'dataToMatchForm',
      'reconciledStatusExceptionOptions',
    ]);
  protected readonly operationClassOptions: SelectOption[] = this.viewService.getDataFromDB([
    'table',
    'modal',
    'dataToMatchForm',
    'operationClassOptions',
  ]);
  protected readonly idControlIds: TIdControlID[] = this.viewService.getDataFromDB([
    'table',
    'modal',
    'dataToMatchForm',
    'idControlIds',
  ]);

  protected readonly isDisabledOperationClassControl: Signal<boolean> = computed(() =>
    [
      EnReconciliationStatus.Imported,
      EnReconciliationStatus.Allocated,
      EnReconciliationStatus.Unreconciled,
    ].includes(this.reconciliationStatus()),
  );
  protected readonly idControlID: Signal<TIdControlID> = computed(() =>
    this.getIdControlID(this.reconciliationOperationClass()),
  );
  protected readonly options: Signal<SelectOption[]> = computed(() =>
    this.isStatusExceptionOption() ? this.reconciledStatusExceptionOptions : this.statusOptions,
  );
  protected readonly isDisabledStatusControl: Signal<boolean> = computed(
    () =>
      this.dataFlags.isLoadingMerchant() ||
      this.dataFlags.isSavingReconciliation() ||
      this.isStatusExceptionOption(),
  );

  private readonly isStatusExceptionOption: WritableSignal<boolean> = signal(false);

  private readonly reconciliationStatus: WritableSignal<EnReconciliationStatus> = signal(null);
  private readonly reconciliationOperationClass: WritableSignal<TReconciliationOperationClassValue> =
    signal(null);

  private readonly changeIdControlEffect: EffectRef = effect(() => {
    const controlID: TIdControlID = this.getIdControlID(this.reconciliationOperationClass());

    this.changeIdControl(controlID);
  });

  private reconciliation: IReconciliation;

  constructor(
    private dataService: ReconciliationDataService,
    private viewService: ReconciliationViewService,
    private cdr: ChangeDetectorRef,
  ) {}

  @Initialize()
  initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.cdr.detectChanges();
      });
  }

  @OnChange('_reconciliation')
  private onChangeReconciliation(reconciliation: IReconciliation): void {
    this.reconciliation = assign(reconciliation);

    const { merchantName }: IReconciliation = this.reconciliation;
    const isStatusExceptionOption: boolean = [
      EnReconciliationStatus.Reconciled,
      EnReconciliationStatus.Imported,
      EnReconciliationStatus.Allocated,
    ].includes(this.reconciliation.status);

    this.isStatusExceptionOption.set(isStatusExceptionOption);
    this.updateMerchantName(merchantName);
  }

  ngOnInit(): void {
    this.initForm();
    this.initData();
    this.copyInitialReconciliationData();
  }

  protected get isDisabledCommentControl(): boolean {
    return this.isDisabledStatusControl() || this.form.pristine;
  }

  private initForm(): void {
    this.form = new FormGroup({
      status: new FormControl(null, { nonNullable: true }),
      nodaTransactionId: new FormControl(null),
      merchantId: new FormControl(null),
      operationClass: new FormControl(null, {
        validators: [Validators.required],
      }),
      merchantName: new FormControl(null),
      period: new FormControl(null, { nonNullable: true }),
      comment: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  private copyInitialReconciliationData(): void {
    this.initialData.set(assign(this.reconciliation));
  }

  private initData(data: IReconciliation = this.reconciliation): void {
    const { status, operationClass }: IReconciliation = data;

    this.form.reset(data);
    this.reconciliationOperationClass.set(operationClass);
    this.reconciliationStatus.set(status);
  }

  public resetData(): void {
    const controlID: TIdControlID = this.getIdControlID(this.reconciliationOperationClass());

    this.initData(this.initialData());
    this.changeIdControl(controlID);
  }

  public save(): void {
    const value: Partial<IReconciliation> = this.form.getRawValue();
    const candidate: Partial<IReconciliation> = excludeEmptyProps(value);

    this.dataService.saveReconciliationDetails(candidate);
    this.detect();
  }

  public detect(): void {
    this.cdr.detectChanges();
  }

  protected getMerchant(): void {
    const { operationClass, nodaTransactionId, merchantId }: Partial<IReconciliation> =
      this.form.value;

    const params: IGetMerchantInfoParams = {
      operationClass,
      merchantId,
      operationId: nodaTransactionId,
    };

    this.dataService.getMerchantName(params);
  }

  protected handleStatusChange(status: EnReconciliationStatus): void {
    this.reconciliationStatus.set(status);
  }

  protected handleOperationClassChange(operationClass: TReconciliationOperationClassValue): void {
    this.reconciliationOperationClass.set(operationClass);
  }

  private updateMerchantName(name: string): void {
    this.form?.controls.merchantName.patchValue(name);
  }

  private getIdControlID(operationClass: TReconciliationOperationClassValue): TIdControlID {
    const operationClassValue: EnReconciliationOperationClass =
      EnReconciliationOperationClass[operationClass];

    switch (operationClassValue) {
      case EnReconciliationOperationClass.Payout:
      case EnReconciliationOperationClass.Payin:
      case EnReconciliationOperationClass.PayinRefund:
      case EnReconciliationOperationClass.Refill:
        return 'nodaTransactionId';
      case EnReconciliationOperationClass.Settlement:
      case EnReconciliationOperationClass.PayoutReversal:
      case EnReconciliationOperationClass.RefundReversal:
      case EnReconciliationOperationClass.PayinReversal:
      case EnReconciliationOperationClass.Fee:
      case EnReconciliationOperationClass.FeeReversal:
        return 'merchantId';
      default:
        return 'nodaTransactionId';
    }
  }

  private changeIdControl(controlId: TIdControlID): void {
    const inactiveIdControls: TIdControlID[] = this.idControlIds.filter(id => id !== controlId);

    inactiveIdControls.forEach(id => {
      this.form.controls[id].setValue(null);
      this.form.controls[id].clearValidators();
      this.form.controls[id].updateValueAndValidity();
    });

    this.form.controls[controlId].addValidators(Validators.required);
  }
}
