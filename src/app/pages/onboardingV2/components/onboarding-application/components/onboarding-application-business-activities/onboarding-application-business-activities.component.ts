import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NUM_10B, NUM_100K } from '@core/constants';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { TValidationDependency } from '@core/modules/form/types/form.types';
import { TMaskitoNumberMaskGenerator } from '@core/types/maskito.types';
import { MaskitoOptions } from '@maskito/core/src/lib/types';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { TApplicationAsyncValidationProperties } from '@page/onboardingV2/types';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { IOnboardingApplication } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { OnboardingV2ApiService } from '@store/modules/onboardingV2/onboarding.api.service';
import { TApplicationBusinessActivitiesForm } from '@store/modules/onboardingV2/types';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { BusinessActivitiesComponentImports } from './imports';

@Component({
  selector: 'ng-onboarding-application-business-activities',
  templateUrl: './onboarding-application-business-activities.component.html',
  styleUrls: ['./onboarding-application-business-activities.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: BusinessActivitiesComponentImports,
  viewProviders: [ControlContainerProvider],
})
export class OnboardingApplicationBusinessActivitiesComponent extends BaseControlContainerComponent {
  private readonly onboardingApiService: OnboardingV2ApiService = inject(OnboardingV2ApiService);
  private readonly fb: FormBuilder = inject(FormBuilder);

  protected form: FormGroup;

  protected readonly industryTypes: SelectOption[] = getDataFromDB(SharedDB, [
    'industryTypes',
  ]);

  private readonly maskitoNumberMaskGenerator: TMaskitoNumberMaskGenerator = getDataFromDB(
    SharedDB,
    [
      'maskitoNumberMaskGenerator',
    ],
  );

  protected readonly countriesSignal: Signal<ICountryV2[]> = toSignal(
    this.onboardingApiService.getLicensingCountries(),
  );

  protected readonly maskitoNumberMask10B: MaskitoOptions = this.maskitoNumberMaskGenerator({
    max: NUM_10B,
    min: 1,
    maximumFractionDigits: 0,
  });
  protected readonly previousYearActualTurnoverMask: MaskitoOptions =
    this.maskitoNumberMaskGenerator({
      max: NUM_10B,
      min: 0,
      maximumFractionDigits: 0,
    });
  protected readonly maskitoNumberMask100K: MaskitoOptions = this.maskitoNumberMaskGenerator({
    max: NUM_100K,
    min: 1,
    maximumFractionDigits: 0,
  });

  protected validationRules: TValidationDependency<IOnboardingApplication>[] = [
    {
      triggerControl: 'businessActivities.industryRequiresRegulatoryLicensing',
      dependentControls: {
        'businessActivities.licenseNumber': [Validators.required],
        'businessActivities.licensingCountry': [Validators.required],
      },
    },
  ];

  protected readonly asyncValidation: InputSignal<
    AsyncValidation<TApplicationAsyncValidationProperties>
  > = input.required();

  protected init(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group<TApplicationBusinessActivitiesForm>({
      industryType: this.fb.control(null, [
        Validators.required,
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.industryType'),
        ),
      ]),
      industryRequiresRegulatoryLicensing: this.fb.control(false),
      licenseNumber: this.fb.control(null, [
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.licenseNumber'),
        ),
      ]),
      licensingCountry: this.fb.control(null, [
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.licensingCountry'),
        ),
      ]),
      businessModel: this.fb.control(null, [
        Validators.required,
        Validators.maxLength(700),
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.businessModel'),
        ),
      ]),
      previousYearActualTurnover: this.fb.control(null, [
        Validators.max(NUM_10B),
        Validators.required,
        Validators.pattern(NSFormPattern.get('at-least-one-digit')),
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.previousYearActualTurnover'),
        ),
      ]),
      expectedMonthlyTurnover: this.fb.control(null, [
        Validators.max(NUM_10B),
        Validators.required,
        Validators.pattern(NSFormPattern.get('at-least-one-digit')),
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.expectedMonthlyTurnover'),
        ),
      ]),
      averageTransactionValue: this.fb.control(null, [
        Validators.max(NUM_100K),
        Validators.required,
        Validators.pattern(NSFormPattern.get('at-least-one-digit')),
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.averageTransactionValue'),
        ),
      ]),
      highestTransaction: this.fb.control(null, [
        Validators.max(NUM_100K),
        Validators.required,
        Validators.pattern(NSFormPattern.get('at-least-one-digit')),
        AssetsFormValidator.errorByValue(
          this.asyncValidation().getErrorsSignal('businessActivities.highestTransaction'),
        ),
      ]),
    });

    this.addControl(this.controlKey(), this.form);
  }

  protected get industryRequiresRegulatoryLicensingControl(): FormControl {
    return this.getControl('industryRequiresRegulatoryLicensing');
  }

  protected unmaskAmount(value: string): string {
    return value.replace(/\s/g, '');
  }
}
