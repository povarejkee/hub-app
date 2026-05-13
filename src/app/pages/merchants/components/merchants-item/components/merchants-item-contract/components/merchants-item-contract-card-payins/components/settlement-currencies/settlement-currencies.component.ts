import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  Injector,
  input,
  InputSignal,
  Signal,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { SelectOption, TSelectOptionWithDisabled } from '@core/modules/form/classes/SelectOption';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { isNullish } from '@noda-lib/utils/handlers';
import { State, useState } from '@noda-lib/utils/state';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import {
  TActiveSettlementCurrency,
  TSettlementCurrency,
  TSettlementCurrencyToSave,
  TSettlementFeesAsyncValidationProperties,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { ContractState } from '../../../../state';
import { SettlementCurrenciesService } from '../../services/settlement-currencies.service';
import { SettlementCurrencyFormComponent } from '../settlement-currency-form/settlement-currency-form.component';
import { SettlementCurrenciesImports } from './imports';

@Component({
  selector: 'ng-settlement-currencies',
  templateUrl: './settlement-currencies.component.html',
  styleUrls: ['./settlement-currencies.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: SettlementCurrenciesImports,
  viewProviders: [ControlContainerProvider],
  providers: [SettlementCurrenciesService],
})
export class SettlementCurrenciesComponent extends BaseControlContainerComponent<TSettlementCurrency> {
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private fb: FormBuilder = inject(FormBuilder);
  private confirmService: ConfirmService = inject(ConfirmService);
  private injector: Injector = inject(Injector);
  private settlementService: SettlementCurrenciesService = inject(SettlementCurrenciesService);

  protected contractState: State<ContractState> = useState(ContractState);

  private currencies: SelectOption[] = getDataFromDB(MerchantsItemContractDb, [
    'fullCurrenciesList',
  ]);

  protected modalHeading: Signal<string> = computed(() =>
    this.activeSettlementCurrency()?.isDefault
      ? 'Default settlement currency'
      : 'Additional settlement currency',
  );

  protected settlementCurrenciesControl: WritableSignal<FormControl<TSettlementCurrency[]>> =
    signal(this.fb.control([]));

  protected settlementCurrenciesValue: Signal<TSettlementCurrency[]>;

  protected readonly availableCurrencies: Signal<TSelectOptionWithDisabled[]> = computed(() =>
    this.settlementService.getAvailableCurrencies(
      this.currencies,
      this.globallyDisabledCurrencies(),
    ),
  );

  protected readonly globallyDisabledCurrencies: Signal<string[]> = computed(() =>
    this.settlementService.getDisabledCurrencies(
      this.settlementCurrenciesValue(),
      this.activeSettlementCurrency()?.index ?? null,
    ),
  );

  protected activeSettlementCurrency: WritableSignal<TActiveSettlementCurrency> = signal(null);

  protected readonly removeSettlementCurrenciesConfirmOptions: TConfirmOptions = getDataFromDB(
    MerchantsItemContractDb,
    [
      'payinsContract',
      'removeThresholdConfirmOptions',
    ],
  );

  protected asyncValidation: InputSignal<
    AsyncValidation<TSettlementFeesAsyncValidationProperties>
  > = input.required();

  private readonly modal: Signal<ModalV2Component> = viewChild(ModalV2Component);
  private readonly ngSettlementCurrencyFormComponent: Signal<SettlementCurrencyFormComponent> =
    viewChild(SettlementCurrencyFormComponent);

  @Bind()
  protected openModal(): void {
    this.modal().open();
  }

  @Bind()
  protected closeModal(): void {
    const isFormDirty: boolean = this.ngSettlementCurrencyFormComponent().form.dirty;

    if (isFormDirty && this.modal().isOpen()) {
      this.confirmClose();
    } else {
      this.closeModalAndResetActiveSettlementCurrency();
    }
  }

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.control(
        [],
        [
          Validators.required,
        ],
      ),
    );

    this.settlementCurrenciesControl.set(
      this.parentFormGroup.get('settlementCurrencies') as FormControl,
    );

    this.settlementCurrenciesValue = toSignal(this.settlementCurrenciesControl().valueChanges, {
      initialValue: this.settlementCurrenciesControl().value || [],
      injector: this.injector,
    });
  }

  private closeModalAndResetActiveSettlementCurrency(): void {
    this.activeSettlementCurrency.set(null);
    this.modal().close();
  }

  private confirmClose(): void {
    this.confirmService
      .confirm()
      .then(
        (isConfirmed: boolean): void =>
          isConfirmed && this.closeModalAndResetActiveSettlementCurrency(),
      );
  }

  protected saveSettlementCurrencies({
    settlementCurrency,
    index,
  }: TSettlementCurrencyToSave): void {
    const currentValue: TSettlementCurrency[] = this.settlementCurrenciesControl().value || [];

    if (isNullish(index)) {
      this.settlementCurrenciesControl().setValue(currentValue.concat(settlementCurrency));
    } else {
      const newSettlementCurrencies: TSettlementCurrency[] = currentValue.map(
        (item: TSettlementCurrency, i: number): TSettlementCurrency =>
          i === index ? settlementCurrency : item,
      );

      this.settlementCurrenciesControl().setValue(newSettlementCurrencies);
    }

    this.settlementCurrenciesControl().markAsDirty();
    this.closeModalAndResetActiveSettlementCurrency();
  }

  protected onDeleteCurrencies(settlementCurrencyIndex: number): void {
    const { currency }: TSettlementCurrency =
      this.settlementCurrenciesControl().value[settlementCurrencyIndex];

    this.confirmService
      .confirm({
        title: `Remove the additional settlement currency ${currency}?`,
        ...this.removeSettlementCurrenciesConfirmOptions,
      })
      .then((isConfirmed: boolean): void => {
        if (isConfirmed) {
          const newSettlementCurrencies: TSettlementCurrency[] =
            this.settlementCurrenciesControl().value.filter(
              (_: TSettlementCurrency, i: number): boolean => i !== settlementCurrencyIndex,
            );
          this.settlementCurrenciesControl().setValue(newSettlementCurrencies);

          this.settlementCurrenciesControl().markAsDirty();
          this.settlementCurrenciesControl().markAsTouched();
          this.settlementCurrenciesControl().updateValueAndValidity();

          this.cdr.markForCheck();
        }
      });
  }

  protected onEditCurrencies(settlementCurrencyIndex: number): void {
    const settlementCurrencyToEdit: TSettlementCurrency =
      this.settlementCurrenciesControl().value[settlementCurrencyIndex];
    this.activeSettlementCurrency.set({
      ...settlementCurrencyToEdit,
      index: settlementCurrencyIndex,
    });
    this.openModal();
  }
}
