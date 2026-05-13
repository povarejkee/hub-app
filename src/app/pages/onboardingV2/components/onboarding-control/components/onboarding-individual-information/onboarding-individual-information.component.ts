import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { convertDateToTuiFormat } from '@core/modules/form/handlers/form.handlers';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { TSignalState } from '@noda-lib/utils/managers';
import { getFormRoles, prepareFormControlValue } from '@page/onboardingV2/handlers';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnBoardingV2ViewService } from '@page/onboardingV2/services/onboarding.view.service';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import { OnboardingV2ViewFlags } from '@page/onboardingV2/states/onboarding.view.flags';
import { TControlAsyncValidationProperties, TControlFormValue } from '@page/onboardingV2/types';
import { TControlPersonDetails, TOnboardingControl } from '@store/modules/onboardingV2/types';
import { tap } from 'rxjs';

import { IndividualInformationImports } from './imports';

@Component({
  selector: 'ng-onboarding-individual-information',
  templateUrl: './onboarding-individual-information.component.html',
  styleUrls: ['./onboarding-individual-information.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: IndividualInformationImports,
  providers: [OverrideErrorStrategyProvider],
})
export class OnboardingIndividualInformationComponent implements AfterViewInit {
  private destroyRef: DestroyRef = inject(DestroyRef);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );
  private viewService: OnBoardingV2ViewService = inject(OnBoardingV2ViewService);
  private dataService: OnBoardingV2DataService = inject(OnBoardingV2DataService);

  // HS-4174: будет раскоменчено
  // private injector: Injector = inject(Injector);

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  protected controlEntity: InputSignal<TOnboardingControl> = input(null, {
    transform: (value: TOnboardingControl) => {
      if (!value) return null;

      return {
        ...value,
        details: {
          ...value.details,
          dateOfBirth: convertDateToTuiFormat(
            (value.details as TControlPersonDetails).dateOfBirth as string,
          ),
        },
        roles: getFormRoles(value.roles),
        // HS-4174: будет раскоменчено
        // documents: Object.keys(value.documents).reduce(
        //   (acc, key) => {
        //     acc[key as keyof TIndividualDocuments] = value.documents[
        //       key as keyof TIndividualDocuments
        //     ]
        //       ? [value.documents[key as keyof TIndividualDocuments] as unknown as TControlDocument]
        //       : null;

        //     return acc;
        //   },
        //   // eslint-disable-next-line @typescript-eslint/prefer-reduce-type-parameter
        //   {} as TIndividualDocuments,
        // ),
      };
    },
  });
  protected loading: InputSignal<boolean> = input(false);

  protected save: OutputEmitterRef<TControlFormValue> = output();
  protected close: OutputEmitterRef<void> = output();

  protected readonly viewFlags: TSignalState<OnboardingV2ViewFlags> =
    this.viewService.getFullSignalState('flags');
  protected readonly dataFlags: TSignalState<OnboardingV2DataFlags> =
    this.dataService.getFullSignalState('flags');

  private readonly asyncValidationProperties: TControlAsyncValidationProperties =
    this.viewService.getDataFromDB([
      'control',
      'asyncValidationProperties',
    ]);

  protected readonly asyncValidation: AsyncValidation<typeof this.asyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);

  public form: FormGroup = new FormGroup({});

  // HS-4174: будет раскоменчено
  // protected isShowDocumentsSection: Signal<boolean> = signal(null);
  // protected requestedDocumentsList: WritableSignal<TRequestedDocuments[]> = signal(null);

  ngAfterViewInit(): void {
    this.updateForm();
    // HS-4174: будет раскоменчено
    // this.setIsShowDocuments();
    this.setIsFormChanged();
  }

  private updateForm(): void {
    if (this.controlEntity()) {
      this.form.reset(this.controlEntity());
    }

    this.viewService.setSignalState('flags', 'isFormChanged', false);
  }

  // HS-4174: будет раскоменчено
  // private setIsShowDocuments(): void {
  //   this.isShowDocumentsSection = toSignal(
  //     this.form?.controls.roles.valueChanges.pipe(
  //       startWith(this.form.controls.roles.value),
  //       map(({ ownershipPercentage, ...restControls }: TControlRoles) => restControls),
  //       distinctUntilChanged(isEqualJSON),
  //       skipWhile(this.isFirstFormOpeningWithNoRoles),
  //       switchMap(roles => this.dataService.getControlEntityRequiredDocuments(roles)),
  //       tap(({ documents }) => this.requestedDocumentsList.set(documents)),
  //       map((data: TRequestedDocumentsList) => Boolean(data.documents.length)),
  //     ),
  //     {
  //       injector: this.injector,
  //     },
  //   );
  // }

  protected submit(): void {
    if (this.form.valid) {
      this.convertDateToString();

      this.save.emit({
        type: 'Person',
        ...prepareFormControlValue(this.form.value),
      });

      this.viewService.setSignalState('flags', 'isFormChanged', false);

      return;
    }

    this.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
  }

  private convertDateToString(): void {
    if (!this.form.value.details.dateOfBirth) return;

    this.form.value.details.dateOfBirth = this.form.value.details.dateOfBirth.toJSON();
  }

  private setIsFormChanged(): void {
    this.form.valueChanges
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap(() => this.viewService.setSignalState('flags', 'isFormChanged', !this.form.pristine)),
      )
      .subscribe();
  }

  // HS-4174: будет раскоменчено
  // private isFirstFormOpeningWithNoRoles(roles: TControlRoles, index: number): boolean {
  //   const hasRoleInTrue: boolean = Object.values(roles).some(Boolean);
  //   const isFirstFormOpeningWithNoRoles: boolean = index === 0 && !hasRoleInTrue;

  //   return isFirstFormOpeningWithNoRoles;
  // }
}
