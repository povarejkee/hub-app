import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  Signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { TStepStatus } from '@core/ui/stepper/types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { GetRequest } from '@noda-lib/utils/http';
import { StepperUtils } from '@page/onboardingV2/classes/StepperUtils';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { EnStepName, EnStepStatus } from '@page/onboardingV2/enums/onboarding.enum';
import { SystemDataService } from '@page/system/services/system.data.service';
import { IOnboarding } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { TStep, TStepWithDisabled } from '@store/modules/onboardingV2/types';
import { RootApiHub } from 'src/app/api';

import { OnboardingPageImports } from './imports';
import { OnboardingPageProviders } from './providers';

@Component({
  selector: 'ng-onboarding-page',
  templateUrl: './onboarding-page.component.html',
  imports: OnboardingPageImports,
  styleUrls: ['./onboarding-page.component.scss'],
  providers: OnboardingPageProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingPageComponent implements OnInit {
  private systemDataService: SystemDataService = inject(SystemDataService);
  private router: Router = inject(Router);
  private rootApiHub: RootApiHub = inject(RootApiHub);

  private onboarding: GetRequest<IOnboarding> = this.rootApiHub.onboarding$;

  protected readonly steps: Signal<TStepWithDisabled[]> = computed(() => {
    const steps: TStep[] = this.onboarding.value()?.steps;
    const firstIncompleteIndex: number = StepperUtils.findTargetStepIndex(
      steps,
      StepperUtils.isStepIncomplete,
    );

    return (
      steps.map((step, index) => ({
        ...step,
        disabled: firstIncompleteIndex >= 0 && index > firstIncompleteIndex,
      })) || []
    );
  });

  protected stepperTabUrls: string[] = getDataFromDB(OnboardingV2DB, ['stepperTabUrls']);
  protected activeItemIndex: number;

  @Bind()
  protected getStepStatus(step: TStep): TStepStatus {
    switch (true) {
      case step.isCompletionRequired: {
        return 'error';
      }
      case step.status === EnStepStatus.Completed: {
        return 'pass';
      }
      default: {
        return 'normal';
      }
    }
  }

  ngOnInit(): void {
    this.systemDataService.getAccountMerchant();
  }

  protected getStepPath(stepName: EnStepName): string {
    return StepperUtils.getStepPath(stepName);
  }

  protected getStepName(stepName: EnStepName): string {
    return stepName === EnStepName.FinalReview ? 'Final review' : stepName;
  }

  protected async onStepClick(event: Event, index: number): Promise<void> {
    // Without this, Taiga will set activeItemIndex immediately on click.
    event.stopPropagation();

    if (this.activeItemIndex === index) {
      return;
    }

    const stepRoute: string = this.getStepPath(this.steps()[index].name);
    const isNavigated: boolean = await this.router.navigate(['onboarding', stepRoute]);

    if (isNavigated) {
      this.activeItemIndex = index;
    }
  }
}
