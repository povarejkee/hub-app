import { ChangeDetectorRef, inject, Injectable, signal, WritableSignal } from '@angular/core';
import {
  FormControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { getErrorMessageFromDB } from '@core/managers/helpers/get-error-message.helper';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { FormValidator as CoreFormValidator } from '@core/modules/form/classes/FormValidator';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { FormValidator, TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { NSFormPattern } from '@noda-lib/utils/form';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { MerchantsItemContactsDB } from '../db';
import { IMerchantsItemContactsFormData } from '../interfaces';
import { TMerchantsItemContactsAsyncValidationProperties } from '../types';

@Injectable()
export class MerchantsItemContactsFormService {
  private readonly fb: UntypedFormBuilder = inject(UntypedFormBuilder);
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

  private readonly asyncValidationProperties: TMerchantsItemContactsAsyncValidationProperties =
    getDataFromDB(MerchantsItemContactsDB, [
      'form',
      'asyncValidationProperties',
    ]);
  private readonly telegramValidators: ValidatorFn[] = getDataFromDB(SharedDB, [
    'telegramInputRules',
    'validators',
  ]);

  public readonly overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );
  public readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;
  public readonly isFormDisabled: WritableSignal<boolean> = signal(true);
  public readonly asyncValidation: AsyncValidation<typeof this.asyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);
  public readonly form: UntypedFormGroup = this.fb.group({
    fullName: [
      null,
      [
        Validators.maxLength(120),
        FormValidator.errorByValue(this.asyncValidation.getErrorsSignal('fullName')),
      ],
    ],
    businessEmail: [
      null,
      [
        FormValidator.pattern({
          pattern: NSFormPattern.get('email'),
          message: getErrorMessageFromDB('emailPattern'),
          optional: true,
        }),
        FormValidator.errorByValue(this.asyncValidation.getErrorsSignal('businessEmail')),
      ],
    ],
    personalEmail: [
      null,
      [
        FormValidator.pattern({
          pattern: NSFormPattern.get('email'),
          message: getErrorMessageFromDB('emailPattern'),
          optional: true,
        }),
        FormValidator.errorByValue(this.asyncValidation.getErrorsSignal('personalEmail')),
      ],
    ],
    phoneOrWhatsAppNumber: this.fb.group({
      phoneNumber: [
        null,
        [
          Validators.required,
          CoreFormValidator.isValidPhoneNumber(),
          FormValidator.errorByValue(this.asyncValidation.getErrorsSignal('nsn')),
        ],
      ],
      countryCode: [null],
    }),
    telegram: [
      null,
      [
        ...this.telegramValidators,
        FormValidator.errorByValue(this.asyncValidation.getErrorsSignal('telegram')),
      ],
    ],
  });

  public toggleFormDisabled(): void {
    this.isFormDisabled.update(disabled => !disabled);
    this.form.markAsPristine();
  }

  public disableEmail(): void {
    this.form.controls.businessEmail.disable();
  }

  public returnFormToInitialState(initialState: IMerchantsItemContactsFormData): void {
    this.form.reset(initialState);

    this.cdr.detectChanges();
    this.phoneNumberControl.setValue(initialState.phoneOrWhatsAppNumber.phoneNumber);
  }

  public get phoneNumberControl(): FormControl {
    return this.form.get('phoneOrWhatsAppNumber.phoneNumber') as FormControl;
  }

  public get countryCodeControl(): FormControl {
    return this.form.get('phoneOrWhatsAppNumber.countryCode') as FormControl;
  }
}
