import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, FormControl, ValidatorFn, Validators } from '@angular/forms';
import { getErrorMessageFromDB } from '@core/managers/helpers/get-error-message.helper';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { FormValidator as CoreFormValidator } from '@core/modules/form/classes/FormValidator';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { NSFormPattern } from '@noda-lib/utils/form';
import { TApplicationAsyncValidationProperties } from '@page/onboardingV2/types';
import { TApplicationContactInformationForm } from '@store/modules/onboardingV2/types';
import { tap } from 'rxjs/operators';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { OnboardingApplicationContactsImports } from './imports';

@Component({
  selector: 'ng-onboarding-application-contacts',
  templateUrl: './onboarding-application-contacts.component.html',
  styleUrls: ['./onboarding-application-contacts.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingApplicationContactsImports,
  viewProviders: [ControlContainerProvider],
})
export class OnboardingApplicationContactsComponent extends BaseControlContainerComponent {
  private fb: FormBuilder = inject(FormBuilder);

  private telegramValidators: ValidatorFn[] = getDataFromDB(SharedDB, [
    'telegramInputRules',
    'validators',
  ]);

  protected phoneNumberControl: Signal<FormControl> = computed(
    () => this.parentFormGroup.get(`${this.controlKey()}.phoneDetails.phoneNumber`) as FormControl,
  );
  protected countryCodeControl: Signal<FormControl> = computed(
    () => this.parentFormGroup.get(`${this.controlKey()}.phoneDetails.countryCode`) as FormControl,
  );

  protected asyncValidation: InputSignal<AsyncValidation<TApplicationAsyncValidationProperties>> =
    input.required();

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group<TApplicationContactInformationForm>({
        contactName: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(80),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('contactInformation.contactName'),
          ),
        ]),
        email: this.fb.control(null, [
          Validators.required,
        ]),
        phoneDetails: this.fb.group({
          countryCode: this.fb.control('GB'),
          phoneNumber: this.fb.control('', [
            Validators.required,
            CoreFormValidator.isValidPhoneNumber(),
            AssetsFormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('contactInformation.phoneDetails.phoneNumber'),
            ),
          ]),
        }),
        telegram: this.fb.control(null, [
          ...this.telegramValidators,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('contactInformation.telegram'),
          ),
        ]),
        personalEmail: this.fb.control(null, [
          AssetsFormValidator.pattern({
            pattern: NSFormPattern.get('email'),
            message: getErrorMessageFromDB('emailPattern'),
            optional: true,
          }),
        ]),
      }),
    );

    this.emailControlBlock();
  }

  protected emailControlBlock(): void {
    const emailControl: AbstractControl = this.parentFormGroup.get('contactInformation.email');

    emailControl?.valueChanges
      .pipe(
        tap(() => emailControl.disable({ emitEvent: false })),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }
}
