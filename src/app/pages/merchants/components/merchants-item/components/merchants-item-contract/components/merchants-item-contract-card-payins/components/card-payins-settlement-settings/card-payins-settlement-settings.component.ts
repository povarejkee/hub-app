import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, Validators } from '@angular/forms';
import { MaskitoBuilder } from '@core/classes/MaskitoBuilder';
import { NUM_1B } from '@core/constants';
import { EnCurrency } from '@core/enums/currency.enum';
import { calculateMask } from '@core/handlers/mask.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { FormControlNonNullable } from '@core/modules/form/classes/FormControlNonNullable';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { MaskitoOptions } from '@maskito/core';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { useApiHub } from '@noda-lib/utils/http';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import {
  TSettlementFeesAsyncValidationProperties,
  TSettlementSettings,
  TSettlementSettingsForm,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';
import { distinctUntilChanged, tap } from 'rxjs/operators';

import { ContractApiHub } from '../../../../api';
import {
  CardPayinsSettlementSettingsImports,
  CardPayinsSettlementSettingsProviders,
} from './imports';

@Component({
  selector: 'ng-card-payins-settlement-settings',
  templateUrl: './card-payins-settlement-settings.component.html',
  styleUrls: ['./card-payins-settlement-settings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardPayinsSettlementSettingsImports,
  viewProviders: [ControlContainerProvider],
  providers: CardPayinsSettlementSettingsProviders,
})
export class CardPayinsSettlementSettingsComponent extends BaseControlContainerComponent<TSettlementSettings> {
  private fb: FormBuilder = inject(FormBuilder);
  private injector: Injector = inject(Injector);

  protected primaryCurrency: EnCurrency =
    useApiHub(ContractApiHub).cardPayinsContract$.value().primaryCurrency;

  protected numberMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
    min: 0,
    max: NUM_1B,
  });
  protected settlementDelayDaysMask: MaskitoOptions = calculateMask({
    min: 1,
    max: 5,
  });

  protected maskWithDefault: (
    defaultValue: string,
    optionalMask: MaskitoOptions,
  ) => MaskitoOptions = MaskitoBuilder.getMaskWithDefault;

  protected frequencyValue: Signal<string>;

  protected readonly settlementDelayDaysHint: string = getDataFromDB(MerchantsItemContractDb, [
    'payinsContract',
    'settlementDelayDaysHint',
  ]);

  protected readonly frequencies: SelectOption[] = getDataFromDB(MerchantsItemContractDb, [
    'payinsContract',
    'selectOptions',
    'frequencies',
  ]);

  protected readonly days: SelectOption[] = getDataFromDB(MerchantsItemContractDb, [
    'payinsContract',
    'selectOptions',
    'days',
  ]);

  // To keep frequency value as an array for single/multi-select compatibility
  protected readonly singleSelectSpecialDays: SelectOption[] = this.days.map(
    (option: SelectOption): SelectOption => ({ ...option, value: [option.value] }),
  );

  protected readonly delayDays: SelectOption[] = Array.from({ length: 5 }, (_, i): SelectOption => {
    const title: string = (i + 1).toString();

    return new SelectOption(title, title);
  });

  protected asyncValidation: InputSignal<
    AsyncValidation<TSettlementFeesAsyncValidationProperties>
  > = input.required();

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group<Partial<TSettlementSettingsForm>>({
        frequency: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('frequency')),
        ]),
        settlementDays: this.fb.control(
          [],
          [
            Validators.required,
            AssetsFormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('settlementDays'),
            ),
          ],
        ),
        settlementDelayDays: new FormControlNonNullable('1', [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('settlementDelayDays'),
          ),
        ]),
        settlementPercentageFee: new FormControlNonNullable(0, [
          Validators.required,
          FormValidator.numberRange(0, 100),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('settlementPercentageFee'),
          ),
        ]),
        settlementFixedFee: new FormControlNonNullable(0, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('settlementFixedFee'),
          ),
        ]),
        minimalSettlementAmount: new FormControlNonNullable(0, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('minimalSettlementAmount'),
          ),
        ]),
      }),
    );

    this.initializeSettlementSettingsValue();
  }

  private initializeSettlementSettingsValue(): void {
    const frequencyControl: AbstractControl = this.getControl('frequency');

    this.frequencyValue = toSignal<string>(
      frequencyControl.valueChanges.pipe(
        distinctUntilChanged(),
        tap((value: string): void => this.resetAndControlSettlementDays(value)),
      ),
      {
        initialValue: frequencyControl.value,
        injector: this.injector,
      },
    );
  }

  protected resetAndControlSettlementDays(value: string): void {
    const settlementDaysControl: AbstractControl = this.getControl('settlementDays');

    settlementDaysControl?.setValue([]);
    if (value) {
      settlementDaysControl.enable();
    } else {
      settlementDaysControl.disable();
    }
  }

  protected unmask(value: string): string {
    return value.replace(/\s/g, '');
  }
}
