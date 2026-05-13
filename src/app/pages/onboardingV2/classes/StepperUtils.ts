import { TStep } from '@store/modules/onboardingV2/types';

import { EnStepName, EnStepStatus } from '../enums/onboarding.enum';

export class StepperUtils {
  public static getStepPath(stepName: EnStepName): string {
    return stepName === EnStepName.FinalReview ? 'final-review' : stepName.toLowerCase();
  }

  public static isStepIncomplete(step: TStep): boolean {
    return step.status !== EnStepStatus.Completed;
  }

  public static findTargetStepIndex(steps: TStep[], callback: (step: TStep) => boolean): number {
    return steps?.findIndex(callback);
  }

  public static getFirstIncompleteStepPath(steps: TStep[]): string {
    const targetStepIndex: number = this.findTargetStepIndex(steps, this.isStepIncomplete);

    return targetStepIndex !== -1 ? this.getStepPath(steps[targetStepIndex].name) : 'application';
  }
}
