import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { FormValidator } from '@noda-lib/assets/form';
import { TControlAsyncValidationProperties } from '@page/onboardingV2/types';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { OnboardingV2ApiService } from '@store/modules/onboardingV2/onboarding.api.service';
import { TuiDay } from '@taiga-ui/cdk';

import { IndividualInformationDetailsImports } from './imports';

@Component({
  selector: 'ng-individual-information-details',
  templateUrl: './individual-information-details.component.html',
  styleUrls: ['./individual-information-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: IndividualInformationDetailsImports,
  viewProviders: [ControlContainerProvider],
})
export class IndividualInformationDetailsComponent extends BaseControlContainerComponent {
  private readonly fb: FormBuilder = inject(FormBuilder);
  private readonly onboardingApiService: OnboardingV2ApiService = inject(OnboardingV2ApiService);

  protected readonly asyncValidation: InputSignal<
    AsyncValidation<TControlAsyncValidationProperties>
  > = input.required();

  protected readonly maxDate: TuiDay = TuiDay.currentLocal().append({ year: -18 });

  protected readonly countriesSignal: Signal<ICountryV2[]> = toSignal(
    this.onboardingApiService.getCitizenshipCountries(),
  );

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group({
        fullName: [
          '',
          [
            Validators.required,
            Validators.maxLength(80),
            FormValidator.errorByValue(this.asyncValidation().getErrorsSignal('details.fullName')),
          ],
        ],
        citizenshipCountry: [
          '',
          [
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('details.citizenshipCountry'),
            ),
          ],
        ],
        dateOfBirth: [
          null,
          [
            Validators.required,
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('details.dateOfBirth'),
            ),
          ],
        ],
        fullResidentialAddress: [
          null,
          [
            Validators.maxLength(350),
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('details.fullResidentialAddress'),
            ),
          ],
        ],
        isPoliticallyExposedPerson: [false],
      }),
    );
  }
}
