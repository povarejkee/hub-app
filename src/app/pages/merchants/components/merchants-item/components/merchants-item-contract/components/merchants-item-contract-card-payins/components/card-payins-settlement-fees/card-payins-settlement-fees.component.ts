import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  Signal,
  signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SYMBOL_INFINITY } from '@core/constants';
import { ModalV2Component } from '@core/modules/components/components/modal-v2/components/modal.component';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { isNullish } from '@noda-lib/utils/handlers';
import { State, useState } from '@noda-lib/utils/state';
import { ThresholdFormComponent } from '@page/merchants/components/merchants-item/components/merchants-item-contract/components/merchants-item-contract-card-payins/components/threshold-form/threshold-form.component';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import { validateThresholds } from '@page/merchants/components/merchants-item/components/merchants-item-contract/handlers/threshold-validation';
import { ContractState } from '@page/merchants/components/merchants-item/components/merchants-item-contract/state';
import {
  TActiveThreshold,
  Threshold,
  ThresholdControl,
  ThresholdToSave,
  TSettlementFees,
  TSettlementFeesAsyncValidationProperties,
  TSettlementForm,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { CardPayinsSettlementFeesImports } from './imports';

@Component({
  selector: 'ng-card-payins-settlement-fees',
  templateUrl: './card-payins-settlement-fees.component.html',
  styleUrls: ['./card-payins-settlement-fees.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardPayinsSettlementFeesImports,
  viewProviders: [ControlContainerProvider],
})
export class CardPayinsSettlementFeesComponent extends BaseControlContainerComponent<TSettlementFees> {
  private fb: FormBuilder = inject(FormBuilder);
  private confirmService: ConfirmService = inject(ConfirmService);

  protected contractState: State<ContractState> = useState(ContractState);

  protected readonly maxThresholdAmount: number = 20;

  protected activeThreshold: WritableSignal<TActiveThreshold> = signal(null);
  protected thresholdValidationsErrors: WritableSignal<string[]> = signal([]);

  protected readonly removeThresholdConfirmOptions: TConfirmOptions = getDataFromDB(
    MerchantsItemContractDb,
    [
      'payinsContract',
      'removeThresholdConfirmOptions',
    ],
  );

  protected thresholdsControl: ThresholdControl;

  protected asyncValidation: InputSignal<
    AsyncValidation<TSettlementFeesAsyncValidationProperties>
  > = input.required();

  private readonly modal: Signal<ModalV2Component> = viewChild(ModalV2Component);
  private readonly ngThresholdFormComponent: Signal<ThresholdFormComponent> =
    viewChild(ThresholdFormComponent);

  @Bind()
  protected openModal(): void {
    this.modal().open();
  }

  @Bind()
  protected closeModal(): void {
    this.modal().close();
  }

  @Bind()
  protected closeThresholdModal(): void {
    const isFormDirty: boolean = this.ngThresholdFormComponent().form.dirty;

    if (isFormDirty && this.modal().isOpen()) {
      this.confirmClose();
    } else {
      this.closeModalAndResetActiveThreshold();
    }
  }

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group<TSettlementForm>({
        thresholds: this.fb.control<Threshold[]>(
          [],
          [
            Validators.required,
          ],
        ),
      }),
    );

    this.thresholdsControl = this.getControl('thresholds');
  }

  private closeModalAndResetActiveThreshold(): void {
    this.activeThreshold.set(null);
    this.thresholdValidationsErrors.set([]);
    this.closeModal();
  }

  private confirmClose(): void {
    this.confirmService
      .confirm()
      .then(
        (isConfirmed: boolean): void => isConfirmed && this.closeModalAndResetActiveThreshold(),
      );
  }

  protected addThreshold(): void {
    this.openModal();
  }

  private validateThreshold(threshold: Threshold, index: number): string[] {
    const currentValue: Threshold[] = this.thresholdsControl.value || [];
    const otherThresholds: Threshold[] = isNullish(index)
      ? currentValue
      : currentValue.filter((_, i) => i !== index);

    return validateThresholds(threshold, otherThresholds);
  }

  protected saveThreshold({ threshold, index }: ThresholdToSave): void {
    this.thresholdValidationsErrors.set(this.validateThreshold(threshold, index));

    if (this.thresholdValidationsErrors().length) {
      return;
    }

    const currentValue: Threshold[] = this.thresholdsControl.value || [];

    if (isNullish(index)) {
      this.thresholdsControl.setValue([...currentValue, threshold]);
    } else {
      const newThresholds: Threshold[] = currentValue.map(
        (item: Threshold, i: number): Threshold => (i === index ? threshold : item),
      );

      this.thresholdsControl.setValue([...newThresholds]);
    }

    this.thresholdsControl.markAsDirty();
    this.closeModalAndResetActiveThreshold();
  }

  protected onDeleteThreshold(thresholdIndex: number): void {
    const { lowerThreshold, upperThreshold } = this.thresholdsControl.value[thresholdIndex];

    this.confirmService
      .confirm({
        title: `Remove threshold € ${lowerThreshold} — ${upperThreshold ? `€ ${upperThreshold}` : SYMBOL_INFINITY}?`,
        ...this.removeThresholdConfirmOptions,
      })
      .then((isConfirmed: boolean): void => {
        if (isConfirmed) {
          const newThresholds: Threshold[] = this.thresholdsControl.value.filter(
            (_, i: number): boolean => i !== thresholdIndex,
          );
          this.thresholdsControl.setValue([...newThresholds]);

          this.thresholdsControl.markAsDirty();
          this.thresholdsControl.markAsTouched();
          this.thresholdsControl.updateValueAndValidity();
        }
      });
  }

  protected onDuplicateThreshold(thresholdIndex: number): void {
    const thresholdToDuplicate: Threshold = this.thresholdsControl.value[thresholdIndex];
    this.activeThreshold.set({ ...thresholdToDuplicate, index: null });
    this.openModal();
  }

  protected onEditThreshold(thresholdIndex: number): void {
    const thresholdToEdit: Threshold = this.thresholdsControl.value[thresholdIndex];
    this.activeThreshold.set({ ...thresholdToEdit, index: thresholdIndex });
    this.openModal();
  }
}
