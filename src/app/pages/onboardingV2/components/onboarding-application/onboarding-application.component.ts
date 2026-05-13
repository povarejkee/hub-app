import { HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  Injector,
  Signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { collectErrorKeys } from '@core/modules/form/handlers/form.handlers';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { TConfirmOptions } from '@core/ui/confirm/types/confirm.types';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { Initialize } from '@noda-lib/utils/decorators';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { deepReplaceValue } from '@noda-lib/utils/handlers';
import { GetRequest } from '@noda-lib/utils/http';
import { TSignalState } from '@noda-lib/utils/managers';
import { EnStepStatus } from '@page/onboardingV2/enums/onboarding.enum';
import { handlerApplicationData } from '@page/onboardingV2/handlers';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { OnBoardingV2ViewService } from '@page/onboardingV2/services/onboarding.view.service';
import { OnboardingV2DataFlags } from '@page/onboardingV2/states/onboarding.data.flags';
import {
  TApplicationAsyncValidationProperties,
  TOnboardingV2Actions,
  TOnboardingV2ActionsError,
} from '@page/onboardingV2/types';
import {
  IOnboarding,
  IOnboardingApplication,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { map } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';
import { RootApiHub } from 'src/app/api';

import { OnboardingApplicationImports } from './imports';

@Component({
  selector: 'ng-onboarding-application',
  templateUrl: './onboarding-application.component.html',
  styleUrls: ['./onboarding-application.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: OnboardingApplicationImports,
  providers: [OverrideErrorStrategyProvider],
})
export class OnboardingApplicationComponent implements AfterViewInit, IDeactivateComponent {
  private readonly injector: Injector = inject(Injector);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private readonly cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly dataService: OnBoardingV2DataService = inject(OnBoardingV2DataService);
  private readonly viewService: OnBoardingV2ViewService = inject(OnBoardingV2ViewService);
  private router: Router = inject(Router);
  private rootApiHub: RootApiHub = inject(RootApiHub);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  protected dataFlags: TSignalState<OnboardingV2DataFlags> =
    this.dataService.getFullSignalState('flags');

  protected closeConfirmOptions: TConfirmOptions = this.viewService.getDataFromDB([
    'closeConfirmOptions',
  ]);
  private readonly asyncValidationProperties: TApplicationAsyncValidationProperties =
    this.viewService.getDataFromDB([
      'application',
      'asyncValidationProperties',
    ]);

  protected readonly asyncValidation: AsyncValidation<TApplicationAsyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);

  protected form: FormGroup = new FormGroup({});

  protected onboarding: GetRequest<IOnboarding> = this.rootApiHub.onboarding$;

  protected isNextButtonDisabled: Signal<boolean> = computed(
    () =>
      this.dataFlags.isSendingApplication() ||
      this.dataFlags.isLoadingApplication() ||
      this.onboarding.loading(),
  );
  protected shouldDisableSaveDraft: Signal<boolean> = this.getShouldDisableSaveDraftSignal();
  protected isSaveDraftDisabled: Signal<boolean> = computed(
    () => this.isNextButtonDisabled() || this.shouldDisableSaveDraft(),
  );
  private $deactivateRef: Signal<DeactivateDirective> = viewChild('ngDeactivateRef', {
    read: DeactivateDirective,
  });

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, payload }: TOnboardingV2Actions): void => {
        switch (type) {
          case 'get-application': {
            this.afterGetApplication(payload);
            break;
          }
          case 'update-application': {
            this.afterUpdateApplication(payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, error }: TOnboardingV2ActionsError): void => {
        switch (type) {
          case 'error-get-application':
            this.afterGetApplicationError(error);
            break;
          case 'error-update-application':
            this.afterUpdateApplicationError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  ngAfterViewInit(): void {
    this.dataService.getApplication();
  }

  private afterGetApplication(applicationData: IOnboardingApplication): void {
    this.form.patchValue(handlerApplicationData(applicationData));
  }

  private afterUpdateApplication({ onboardingInfo }: IOnboardingApplication): void {
    this.form.markAsPristine();
    this.onboarding.value.set(onboardingInfo);
    this.router.navigateByUrl('/onboarding/control');
  }

  private afterGetApplicationError(errors: HttpErrorResponse): void {}

  private afterUpdateApplicationError(errors: HttpErrorResponse): void {
    this.asyncValidation.initializeErrors(errors, this.form);
  }

  protected submit(): void {
    if (this.form.valid) {
      const isApplicationCompleted: boolean =
        this.onboarding.value().steps[0].status === EnStepStatus.Completed;

      this.asyncValidation.clearErrors();

      if (isApplicationCompleted && !this.form.dirty) {
        this.router.navigateByUrl('/onboarding/control');

        return;
      }

      this.dataService.updateApplication(deepReplaceValue(this.form.getRawValue()));

      return;
    }

    this.overrideErrorStrategyService.setError();
    updateTreeValidity(this.form);
    scrollToElement('.application .ng-invalid:not(form):not(fieldset)');
  }

  public async canDeactivate(): Promise<boolean> {
    return this.$deactivateRef()?.canDeactivate();
  }

  protected saveAsDraft(): void {
    this.overrideErrorStrategyService.resetError();
    this.asyncValidation.clearErrors();

    this.dataService.updateApplication(
      deepReplaceValue({ isDraft: true, ...this.form.getRawValue() }),
    );
  }

  private getShouldDisableSaveDraftSignal(): Signal<boolean> {
    return toSignal<boolean>(
      this.form.valueChanges.pipe(
        map((): boolean => {
          const errorKeys: string[] = collectErrorKeys(this.form);
          const hasNoErrors: boolean = !errorKeys.length;

          if (hasNoErrors) {
            return false;
          }

          const hasOnlyRequiredError: boolean = errorKeys.every(s => s === 'required');

          return !hasOnlyRequiredError;
        }),
        distinctUntilChanged(),
      ),
      {
        injector: this.injector,
      },
    );
  }
}
