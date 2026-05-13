import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  InputSignal,
  Signal,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { calculateMask } from '@core/handlers/mask.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { FormValidator as CoreFormValidator } from '@core/modules/form/classes/FormValidator';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { TCheckboxGroupOption } from '@core/modules/form/types/form.types';
import { MaskitoOptions } from '@maskito/core';
import { FormValidator as AssetsFormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { TControlAsyncValidationProperties } from '@page/onboardingV2/types';

import { IndividualInformationRolesImports } from './imports';

@Component({
  selector: 'ng-individual-information-roles',
  templateUrl: './individual-information-roles.component.html',
  styleUrls: ['./individual-information-roles.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: IndividualInformationRolesImports,
  viewProviders: [ControlContainerProvider],
})
export class IndividualInformationRolesComponent extends BaseControlContainerComponent {
  private fb: FormBuilder = inject(FormBuilder);

  protected checkboxOptions: TCheckboxGroupOption[] = getDataFromDB(OnboardingV2DB, [
    'control',
    'checkboxes',
    'person',
  ]);

  protected asyncValidation: InputSignal<AsyncValidation<TControlAsyncValidationProperties>> =
    input.required();

  protected ownershipPercentageMask: MaskitoOptions = calculateMask({
    maximumFractionDigits: 2,
    decimalSeparator: '.',
  });

  protected messagesContainerRef: Signal<ViewContainerRef> = viewChild('messagesContainer', {
    read: ViewContainerRef,
  });

  protected init(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group({
        roleCheckboxes: this.fb.control({
          isUboRole: false,
          isDirectorRole: false,
          isAuthorizedSignatoryRole: false,
        }),
        ownershipPercentage: this.fb.control('', [
          CoreFormValidator.numberRange(25, 100),
          AssetsFormValidator.errorByValue(
            this.asyncValidation().getErrorsSignal('roles.ownershipPercentage'),
          ),
        ]),
      }),
    );
  }
}
