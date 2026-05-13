import { ChangeDetectionStrategy, Component, inject, input, InputSignal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MaskitoBuilder } from '@core/classes/MaskitoBuilder';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { GeneralErrorMessagesDB } from '@core/modules/form/db/general-error-messages.db';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { MaskitoOptions } from '@maskito/core';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { MerchantsItemContractDb } from '@page/merchants/components/merchants-item/components/merchants-item-contract/db';
import {
  TCardPayinsContract,
  TCardPayinsContractForm,
  TSettlementFeesAsyncValidationProperties,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';

import { CardPayinsContractImports } from './imports';

@Component({
  selector: 'ng-card-payins-contract',
  templateUrl: './card-payins-contract.component.html',
  styleUrls: ['./card-payins-contract.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: CardPayinsContractImports,
  viewProviders: [ControlContainerProvider],
})
export class CardPayinsContractComponent extends BaseControlContainerComponent<TCardPayinsContract> {
  private fb: FormBuilder = inject(FormBuilder);

  protected readonly contractNumberMaxLength: number = 100;

  protected hideFieldError: boolean = false;

  protected emailMask: MaskitoOptions = MaskitoBuilder.emailMask();

  protected readonly merchantAcquiringLocation: SelectOption[] = getDataFromDB(
    MerchantsItemContractDb,
    [
      'payinsContract',
      'selectOptions',
      'merchantAcquiringLocation',
    ],
  );

  protected asyncValidation: InputSignal<
    AsyncValidation<TSettlementFeesAsyncValidationProperties>
  > = input.required();

  @Bind()
  protected billingEmailAddressesMsgMapFn(message: string): string {
    const isPatternError: boolean = (this.hideFieldError =
      message === GeneralErrorMessagesDB.emailsPattern);

    return isPatternError ? '' : message;
  }

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group<TCardPayinsContractForm>({
        contractNumber: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(this.contractNumberMaxLength),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('contractNumber'),
          ),
        ]),
        startDate: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(this.asyncValidation().getErrorsSignal('startDate')),
        ]),
        merchantAcquiringLocation: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('merchantAcquiringLocation'),
          ),
        ]),
        billingEmailAddresses: this.fb.control(null, [
          Validators.required,
          FormValidator.multipleEmailsValidator(),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('billingEmailAddresses'),
          ),
        ]),
      }),
    );
  }
}
