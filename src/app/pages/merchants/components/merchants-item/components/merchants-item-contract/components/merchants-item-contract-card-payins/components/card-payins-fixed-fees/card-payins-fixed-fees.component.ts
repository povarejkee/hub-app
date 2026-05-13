import { ChangeDetectionStrategy, Component, inject, input, InputSignal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MaskitoBuilder } from '@core/classes/MaskitoBuilder';
import { NUM_1B } from '@core/constants';
import { EnCurrency } from '@core/enums/currency.enum';
import { calculateMask } from '@core/handlers/mask.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { FormControlNonNullable } from '@core/modules/form/classes/FormControlNonNullable';
import { FormValidator as CoreFormValidator } from '@core/modules/form/classes/FormValidator';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { MaskitoOptions } from '@maskito/core';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { useApiHub } from '@noda-lib/utils/http';
import {
  TFixedFees,
  TFixedFeesForm,
  TSettlementFeesAsyncValidationProperties,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { ContractApiHub } from '../../../../api';
import { CardPayinsFixedFeesImports } from './imports';

@Component({
  selector: 'ng-card-payins-fixed-fees',
  templateUrl: './card-payins-fixed-fees.component.html',
  styleUrls: ['./card-payins-fixed-fees.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardPayinsFixedFeesImports,
  viewProviders: [ControlContainerProvider],
})
export class CardPayinsFixedFeesComponent extends BaseControlContainerComponent<TFixedFees> {
  private fb: FormBuilder = inject(FormBuilder);

  protected primaryCurrency: EnCurrency =
    useApiHub(ContractApiHub).cardPayinsContract$.value().primaryCurrency;

  protected numberMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
    min: 0,
    max: NUM_1B,
  });

  protected maskWithDefault: (
    defaultValue: string,
    optionalMask: MaskitoOptions,
  ) => MaskitoOptions = MaskitoBuilder.getMaskWithDefault;

  protected daysMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 0,
    min: 1,
    max: 365,
  });

  protected asyncValidation: InputSignal<
    AsyncValidation<TSettlementFeesAsyncValidationProperties>
  > = input.required();

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group<TFixedFeesForm>({
        decline: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('decline')),
        ]),
        refund: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('refund')),
        ]),
        chargeback: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('chargeback')),
        ]),
        prearbitration: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('prearbitration'),
          ),
        ]),
        arbitration: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('arbitration')),
        ]),
        setup: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('setup')),
        ]),
        monthlyMaintenance: new FormControlNonNullable('0', [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('monthlyMaintenance'),
          ),
        ]),
        rollingReservePercentage: new FormControlNonNullable('0', [
          Validators.required,
          CoreFormValidator.numberRange(0, 100),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('rollingReservePercentage'),
          ),
        ]),
        rollingReservePeriod: this.fb.control(null, [
          Validators.required,
          CoreFormValidator.numberRange(0, 365),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('rollingReservePeriod'),
          ),
        ]),
      }),
    );
  }

  protected unmask(value: string): string {
    return value.replace(/\s/g, '');
  }
}
