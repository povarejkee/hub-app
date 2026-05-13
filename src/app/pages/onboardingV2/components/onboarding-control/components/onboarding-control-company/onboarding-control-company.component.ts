import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  Signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { calculateMask } from '@core/handlers/mask.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { FormValidator as CoreFormValidator } from '@core/modules/form/classes/FormValidator';
import { TCheckboxGroupOption } from '@core/modules/form/types/form.types';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { MaskitoOptions } from '@maskito/core';
import {
  FormValidator as AssetsFormValidator,
  TOverrideErrorsStrategyFn,
} from '@noda-lib/assets/form';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { TSignalState } from '@noda-lib/utils/managers';
import {
  getFormRoles,
  handlerControlData,
  prepareFormControlValue,
} from '@page/onboardingV2/handlers';
import { OnBoardingV2ViewService } from '@page/onboardingV2/services/onboarding.view.service';
import { OnboardingV2ViewFlags } from '@page/onboardingV2/states/onboarding.view.flags';
import { TControlAsyncValidationProperties, TControlFormValue } from '@page/onboardingV2/types';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { OnboardingV2ApiService } from '@store/modules/onboardingV2/onboarding.api.service';
import { TOnboardingControl } from '@store/modules/onboardingV2/types';
import { TuiDay } from '@taiga-ui/cdk';
import { tap } from 'rxjs/operators';

import { OnboardingControlCompanyImports } from './imports';

@Component({
  selector: 'ng-onboarding-control-company',
  templateUrl: './onboarding-control-company.component.html',
  styleUrls: ['./onboarding-control-company.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingControlCompanyImports,
  providers: [OverrideErrorStrategyProvider],
})
export class OnboardingControlCompanyComponent implements OnInit {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private onboardingApiService: OnboardingV2ApiService = inject(OnboardingV2ApiService);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  private viewService: OnBoardingV2ViewService = inject(OnBoardingV2ViewService);
  public readonly viewFlags: TSignalState<OnboardingV2ViewFlags> =
    this.viewService.getFullSignalState('flags');

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  protected readonly maxDate: TuiDay = TuiDay.currentLocal();

  private fb: UntypedFormBuilder = inject(UntypedFormBuilder);
  protected form: UntypedFormGroup;

  protected checkboxOptions: TCheckboxGroupOption[] = this.viewService.getDataFromDB([
    'control',
    'checkboxes',
    'company',
  ]);

  private readonly asyncValidationProperties: TControlAsyncValidationProperties =
    this.viewService.getDataFromDB([
      'control',
      'asyncValidationProperties',
    ]);
  private readonly asyncValidation: AsyncValidation<typeof this.asyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);
  protected ownershipMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
  });

  protected countriesSignal: Signal<ICountryV2[]> = toSignal(
    this.onboardingApiService.getControlIncorporationCountries(),
  );

  protected controlEntity: InputSignal<TOnboardingControl> = input.required({
    transform: (value: TOnboardingControl) => {
      if (!value) return null;

      return {
        ...value,
        roles: getFormRoles(value.roles),
      };
    },
  });

  protected loading: InputSignal<boolean> = input(false);

  protected save: OutputEmitterRef<TControlFormValue> = output();
  protected close: OutputEmitterRef<void> = output();

  ngOnInit(): void {
    this.initForm();
    this.updateForm(this.controlEntity());
    this.setIsFormChanged();
  }

  private initForm(): void {
    this.form = this.fb.group({
      details: this.fb.group({
        legalName: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(80),
          AssetsFormValidator.errorByValue(
            this.asyncValidation.getErrorsSignal('details.legalName'),
          ),
        ]),
        countryOfIncorporation: this.fb.control(null, [
          AssetsFormValidator.errorByValue(
            this.asyncValidation.getErrorsSignal('details.countryOfIncorporation'),
          ),
        ]),
        dateOfIncorporation: this.fb.control(null, [
          Validators.required,
          AssetsFormValidator.errorByValue(
            this.asyncValidation.getErrorsSignal('details.dateOfIncorporation'),
          ),
        ]),
        registrationNumber: this.fb.control(null, [
          Validators.required,
          Validators.maxLength(120),
          AssetsFormValidator.errorByValue(
            this.asyncValidation.getErrorsSignal('details.registrationNumber'),
          ),
        ]),
        fullRegisteredBusinessAddress: this.fb.control(null, [
          Validators.maxLength(350),
          AssetsFormValidator.errorByValue(
            this.asyncValidation.getErrorsSignal('details.fullRegisteredBusinessAddress'),
          ),
        ]),
      }),
      roles: this.fb.group({
        roleCheckboxes: this.fb.control({
          isShareholderRole: false,
          isDirectorRole: false,
        }),
        ownershipPercentage: this.fb.control(null, [
          CoreFormValidator.numberRange(25, 100),
          AssetsFormValidator.errorByValue(
            this.asyncValidation.getErrorsSignal('roles.ownershipPercentage'),
          ),
        ]),
      }),
    });
  }

  private updateForm(data: TOnboardingControl): void {
    const formData: TOnboardingControl = handlerControlData(data);

    if (formData) {
      this.form?.reset(handlerControlData(data));
    }

    this.viewService.setSignalState('flags', 'isFormChanged', false);
  }

  protected submit(): void {
    if (this.form.valid) {
      this.save.emit({
        type: 'Company',
        ...prepareFormControlValue(this.form.value),
      });

      this.viewService.setSignalState('flags', 'isFormChanged', false);

      return;
    }

    this.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
  }

  private setIsFormChanged(): void {
    this.form.valueChanges
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap(() => this.viewService.setSignalState('flags', 'isFormChanged', !this.form.pristine)),
      )
      .subscribe();
  }
}
