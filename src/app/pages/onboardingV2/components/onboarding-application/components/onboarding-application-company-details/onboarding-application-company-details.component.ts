import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { TValidationDependency } from '@core/modules/form/types/form.types';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TApplicationAsyncValidationProperties } from '@page/onboardingV2/types';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { IOnboardingApplication } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { OnboardingV2ApiService } from '@store/modules/onboardingV2/onboarding.api.service';
import { TApplicationCompanyDetailsForm } from '@store/modules/onboardingV2/types';
import { TuiDay } from '@taiga-ui/cdk';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { OnboardingApplicationCompanyDetailsImports } from './imports';

@Component({
  selector: 'ng-onboarding-application-company-details',
  templateUrl: './onboarding-application-company-details.component.html',
  styleUrls: ['./onboarding-application-company-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingApplicationCompanyDetailsImports,
  viewProviders: [ControlContainerProvider],
})
export class OnboardingApplicationCompanyDetailsComponent extends BaseControlContainerComponent {
  private readonly onboardingApiService: OnboardingV2ApiService = inject(OnboardingV2ApiService);
  private fb: FormBuilder = inject(FormBuilder);

  protected readonly asyncValidation: InputSignal<
    AsyncValidation<TApplicationAsyncValidationProperties>
  > = input.required();

  protected get isSameAddress(): FormControl {
    return this.getControl('physicalAddressIsTheSameAsRegisteredAddress');
  }
  protected readonly maxDate: TuiDay = TuiDay.currentLocal();

  protected readonly businessTypes: SelectOption[] = getDataFromDB(SharedDB, [
    'businessTypes',
  ]);

  protected countriesSignal: Signal<ICountryV2[]> = toSignal(
    this.onboardingApiService.getApplicationIncorporationCountries(),
  );

  protected validationRules: TValidationDependency<IOnboardingApplication>[] = [
    {
      triggerControl: 'companyDetails.physicalAddressIsTheSameAsRegisteredAddress',
      dependentControls: {
        'companyDetails.fullPhysicalAddress': [Validators.required],
      },
      condition: triggerControl => !Boolean(triggerControl),
    },
  ];

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group<TApplicationCompanyDetailsForm>({
        legalName: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(80),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.legalName'),
          ),
        ]),
        typeOfBusiness: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.typeOfBusiness'),
          ),
        ]),
        countryOfIncorporation: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.countryOfIncorporation'),
          ),
        ]),
        registrationNumber: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(120),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.registrationNumber'),
          ),
        ]),
        incorporationDate: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.incorporationDate'),
          ),
        ]),
        fullRegisteredBusinessAddress: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(350),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.fullRegisteredBusinessAddress'),
          ),
        ]),
        physicalAddressIsTheSameAsRegisteredAddress: this.fb.control(true),
        fullPhysicalAddress: this.fb.control(null, [
          Validators.maxLength(350),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('companyDetails.fullPhysicalAddress'),
          ),
        ]),
      }),
    );
  }
}
