import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  Signal,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { TEnumKeys } from '@noda-lib/utils/types';
import { EnTrustedPaymentsLimits } from '@page/trusted-payments/enums/trusted-payments.enums';
import { TrustedPaymentsDataService } from '@page/trusted-payments/services/trusted-payments.data.service';
import { TrustedPaymentsViewService } from '@page/trusted-payments/services/trusted-payments.view.service';
import { TrustedPaymentsDataFlags } from '@page/trusted-payments/states/trusted-payments.data.flags';
import {
  TTrustedPaymentsForm,
  TTrustedPaymentsFormValues,
} from '@page/trusted-payments/types/trusted-payments.types';
import { EnSettlementFrequency } from '@store/modules/contract/enums/contract.enums';
import { ITrustedPayments } from '@store/modules/trusted-payments/interfaces/ITrustedPayments';
import { RootStore } from '@store/store/classes/Store.model';
import { TCurrency } from '@store/types/store.types';

import { TrustedPaymentsFormImports } from './imports/trusted-payments-form.imports';

@UntilDestroy()
@Component({
  selector: 'ng-trusted-payments-form',
  templateUrl: './trusted-payments-form.component.html',
  styleUrls: ['./trusted-payments-form.component.scss'],
  imports: TrustedPaymentsFormImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustedPaymentsFormComponent implements OnInit, OnInitActionsListener {
  private readonly alerts: AlertService = inject(AlertService);

  public selectOptions: SelectOption[] = this.viewService.getDataFromDB([
    'form',
    'select-options'
  ]);

  public dataFlags: TrustedPaymentsDataFlags = this.dataService.getFullState('flags');

  private rootStore: Store<RootStore> = useRootStore();
  public accountCurrency: Signal<TCurrency> = this.rootStore.accountCurrency;

  public form: FormGroup<TTrustedPaymentsForm>;

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: TrustedPaymentsDataService,
    private viewService: TrustedPaymentsViewService,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(({ type, payload }) => {
        switch (type) {
          case 'save-trusted-payments': {
            this.afterSaveForm();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  private afterSaveForm(): void {
    this.alerts.open('The form is saved');
    this.form.markAsPristine();
  }

  public getLimit(prop: TEnumKeys<typeof EnTrustedPaymentsLimits>): number {
    return EnTrustedPaymentsLimits[prop];
  }

  public get disabledDeactivate(): boolean {
    return !this.form.pristine;
  }

  public get disabledReset(): boolean {
    return this.dataFlags.isSavingForm || this.form.pristine;
  }

  public get disabledSubmit(): boolean {
    return this.form.invalid;
  }

  public get turnoverText(): string {
    switch (this.form.value.period) {
      case EnSettlementFrequency.Weekly:
        return 'weekly';

      case EnSettlementFrequency.Monthly:
        return 'monthly';

      default:
        return 'lifetime';
    }
  }

  private initForm(): void {
    this.form = new FormGroup({
      period: new FormControl(null),
      turnoverThreshold: new FormControl(null),
      turnover: new FormControl(null, Validators.max(this.getLimit('MAX_TURNOVER_VALUE'))),
      limitPerUser: new FormControl(null),
      totalLimit: new FormControl(null),
    });

    this.updateForm();
  }

  private updateForm(): void {
    const trustedPaymentsValue: ITrustedPayments =
      this.dataService.getStreamValue('trustedPayments$');

    const { isEnabled, ...formValues }: ITrustedPayments = trustedPaymentsValue;

    this.form.patchValue(formValues);
  }

  public save(): void {
    const trustedPaymentsValue: ITrustedPayments =
      this.dataService.getStreamValue('trustedPayments$');

    const candidate: ITrustedPayments = {
      ...(this.form.value as TTrustedPaymentsFormValues),
      isEnabled: trustedPaymentsValue.isEnabled,
    };

    this.dataService.saveTrustedPayments(candidate);
  }

  public reset(): void {
    this.updateForm();
    this.form.markAsPristine();
  }
}
