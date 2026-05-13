import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  Injector,
  input,
  InputSignal,
  OnInit,
  Signal,
  signal,
  TemplateRef,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { GetRequest } from '@noda-lib/utils/http';
import { WINDOW } from '@noda-lib/utils/injection';
import { StepperUtils } from '@page/onboardingV2/classes/StepperUtils';
import { EnOnboardingStatus, EnStepName } from '@page/onboardingV2/enums/onboarding.enum';
import { OnBoardingV2DataService } from '@page/onboardingV2/services/onboarding.data.service';
import { TOnboardingV2Actions } from '@page/onboardingV2/types';
import { SystemDataService } from '@page/system/services/system.data.service';
import { AccountController } from '@store/modules/account/account.controller';
import {
  IOnboarding,
  IOnboardingFinalReview,
  IOnboardingSignResponse,
} from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import {
  TControlCompanyDetails,
  TControlPersonDetails,
  TFinalReviewBusinessOwner,
  TStep,
} from '@store/modules/onboardingV2/types';
import { UsersController } from '@store/modules/users/users.controller';
import { forkJoin, map, tap } from 'rxjs';
import { RootApiHub } from 'src/app/api';
import { INavFeatures } from 'src/app/api/interfaces/nav-sidebar.interface';

import { FinalReviewDB } from '../../db';
import { TableRow, TFinalReviewSection, TNotification, TNotifications } from '../../types';
import { FinalReviewDetailsImports } from './imports';

@Component({
  selector: 'ng-final-review-details',
  templateUrl: './final-review-details.component.html',
  styleUrls: ['./final-review-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: FinalReviewDetailsImports,
})
export class FinalReviewDetailsComponent implements OnInit {
  private readonly alerts: AlertService = inject(AlertService);
  private fb: FormBuilder = inject(FormBuilder);
  private injector: Injector = inject(Injector);
  private dataService: OnBoardingV2DataService = inject(OnBoardingV2DataService);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private window: Window = inject(WINDOW);
  private router: Router = inject(Router);
  private accountController: AccountController = inject(AccountController);
  private userController: UsersController = inject(UsersController);
  private systemService: SystemDataService = inject(SystemDataService);
  private menuItems: GetRequest<INavFeatures> = inject(RootApiHub).menuItems$;

  protected readonly isSigningApplication: Signal<boolean> = this.dataService.selectSignalState(
    'flags',
    'isSigningApplication',
  );

  protected data: InputSignal<IOnboardingFinalReview> = input.required();

  protected newWindow: WindowProxy;
  protected enOnboardingStatus: typeof EnOnboardingStatus = EnOnboardingStatus;
  protected onboardingData: GetRequest<IOnboarding> = inject(RootApiHub).onboarding$;
  protected onboardingValue: IOnboarding = this.onboardingData.value();

  protected firstIncompleteStep: Signal<TStep> = computed(() =>
    this.onboardingValue?.steps.find(step => step.isCompletionRequired),
  );
  protected isShowNotAllowedToSignNotification: WritableSignal<boolean> = signal(false);
  protected isHideTopNotification: Signal<boolean> = computed(
    () => this.notificationConfig() === this.notifications.notAllowedToSign,
  );

  protected notificationConfig: Signal<TNotification> = computed(() => {
    switch (true) {
      case this.onboardingValue.status === this.enOnboardingStatus.InReview: {
        return this.notifications.inReview;
      }
      case this.onboardingValue.status === this.enOnboardingStatus.ActionNeeded: {
        const comment: string = this.onboardingValue.comment;

        return {
          ...this.notifications.actionNeeded,
          description: comment && `"${comment}".`,
        };
      }
      case this.firstIncompleteStep()?.isCompletionRequired: {
        return this.notifications.incompleteWarning;
      }
      case this.isShowNotAllowedToSignNotification(): {
        return this.notifications.notAllowedToSign;
      }
      default: {
        return null;
      }
    }
  });

  protected form: FormGroup = this.fb.group({
    isTrueInformation: [false],
    isNotUnderSanctions: [false],
    isAllowToStoreData: [false],
    isNoUSAControl: [false],
  });

  protected allowSigning: Signal<boolean> = toSignal(
    this.form.valueChanges.pipe(
      map(formValue => Object.values(formValue).every(control => control)),
      tap(
        (allowSigning: boolean) =>
          allowSigning && this.isShowNotAllowedToSignNotification.set(false),
      ),
    ),
    {
      injector: this.injector,
      initialValue: false,
    },
  );

  protected readonly dataSections: TFinalReviewSection[] = getDataFromDB(FinalReviewDB, [
    'sections',
  ]);
  protected readonly companyDetailsRows: TableRow[] = getDataFromDB(FinalReviewDB, [
    'companyDetails',
    'tableRows',
  ]);
  protected readonly individualDetailsRows: TableRow[] = getDataFromDB(FinalReviewDB, [
    'individualDetails',
    'tableRows',
  ]);
  private readonly notifications: TNotifications = getDataFromDB(FinalReviewDB, [
    'notifications',
  ]);

  private readonly signingError: Signal<TemplateRef<any>> = viewChild('signingError');

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type, payload }: TOnboardingV2Actions): void => {
        switch (type) {
          case 'sign-application': {
            this.afterSigningApplication(payload);
            break;
          }
        }
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type }): void => {
        switch (type) {
          case 'error-sign-application': {
            this.afterSigningApplicationError();
            break;
          }
        }
      });
  }

  ngOnInit(): void {
    this.updateForm();
  }

  private updateForm(): void {
    if (this.onboardingValue?.status === this.enOnboardingStatus.InReview) {
      Object.values(this.form.controls).forEach((control: FormControl) => {
        control.setValue(true);
      });
      this.form.disable();
    }
  }

  protected getIncompleteStepPath(stepName: EnStepName): string {
    return StepperUtils.getStepPath(stepName);
  }

  protected getBusinessName(business: TFinalReviewBusinessOwner): string {
    if (business.type === 'Company') {
      return (business.details as TControlCompanyDetails).legalName;
    }

    return (business.details as TControlPersonDetails).fullName;
  }

  protected signApplication(): void {
    if (!this.allowSigning()) {
      this.isShowNotAllowedToSignNotification.set(true);

      return;
    }

    this.dataService.signApplication();
    this.newWindow = this.window.open('/onboarding/processing', '_blank');
  }

  private afterSigningApplication({ onboardingInfo, url }: IOnboardingSignResponse): void {
    const shouldRedirectToMain: boolean =
      url && onboardingInfo.status === EnOnboardingStatus.Completed;

    this.newWindow.location.href = url;
    this.onboardingData.value.set(onboardingInfo);

    if (shouldRedirectToMain) {
      this.reloadDataAndRedirect();
    }
  }

  private reloadDataAndRedirect(): void {
    this.systemService.getNavTransactionsBalance();

    forkJoin({
      user: this.userController.getCurrentUser(),
      merchant: this.accountController.getAccountMerchant(),
      menuItems: this.menuItems.request(),
    }).subscribe(({ menuItems }) => {
      this.menuItems.value.set(menuItems);
      this.router.navigateByUrl('/');
    });
  }

  private afterSigningApplicationError(): void {
    this.newWindow.close();
    this.alerts.open(this.signingError(), 'error', { autoClose: 7000 });
  }
}
