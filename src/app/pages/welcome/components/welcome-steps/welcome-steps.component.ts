import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { condition, isNullish } from '@noda-lib/utils/handlers';
import { WelcomeStepStatus } from '@page/welcome/classes/WelcomeStepStatus';
import { EnWelcomeStepStatus, EnWelcomeStepValue } from '@page/welcome/enums/welcome.enums';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { WelcomeViewService } from '@page/welcome/services/welcome.view.service';
import { TWelcomeViewStep } from '@page/welcome/types/welcome.types';

import { WelcomeStepsImports } from './imports/welcome-steps.imports';

@Component({
    selector: 'ng-welcome-steps',
    templateUrl: './welcome-steps.component.html',
    styleUrls: ['./welcome-steps.component.scss'],
    imports: WelcomeStepsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomeStepsComponent {
  public steps: TWelcomeViewStep[] = this.viewService.getDataFromDB([
    'steps',
    'items',
  ]);

  @Input('steps')
  public set _steps(value: IWelcomeStep[]) {
    this.transformToViewSteps(value);
  }

  constructor(private viewService: WelcomeViewService) {}

  private transformToViewSteps(steps: IWelcomeStep[]): void {
    steps.forEach((step: IWelcomeStep) => {
      const viewStep: TWelcomeViewStep = this.getViewStepById(step.value);
      const isMafStep: boolean = 'mafStatus' in step;

      viewStep.params.item = step;
      viewStep.params.type = condition(
        isMafStep,
        this.getMafStepTypeByStatus(step),
        this.getSimpleStepTypeByStatus(step),
      );
    });
  }

  private getViewStepById(id: EnWelcomeStepValue): TWelcomeViewStep {
    return this.steps.find(s => s.id === id);
  }

  private getSimpleStepTypeByStatus(step: IWelcomeStep): TWelcomeViewStep['params']['type'] {
    const { status }: IWelcomeStep = step;

    switch (status) {
      case EnWelcomeStepStatus.InProgress:
      case EnWelcomeStepStatus.InReview: {
        return 'warning';
      }
      case EnWelcomeStepStatus.Completed: {
        return 'success';
      }
      default: {
        return 'default';
      }
    }
  }

  private getMafStepTypeByStatus(step: IWelcomeStep): TWelcomeViewStep['params']['type'] {
    const { mafStatus, ndaStatus }: IWelcomeStep = step;

    const mafWarningCondition: boolean =
      WelcomeStepStatus.isInProgress(mafStatus) || WelcomeStepStatus.isInReview(mafStatus);

    const mafSuccessCondition: boolean =
      WelcomeStepStatus.isCompleted(mafStatus) && isNullish(ndaStatus);

    const ndaWarningCondition: boolean =
      WelcomeStepStatus.isCompleted(mafStatus) &&
      (WelcomeStepStatus.isInProgress(ndaStatus) || WelcomeStepStatus.isInReview(ndaStatus));

    const ndaSuccessCondition: boolean =
      WelcomeStepStatus.isCompleted(mafStatus) && WelcomeStepStatus.isCompleted(ndaStatus);

    switch (true) {
      case mafWarningCondition:
      case ndaWarningCondition:
        return 'warning';

      case mafSuccessCondition:
      case ndaSuccessCondition:
        return 'success';

      default:
        return 'default';
    }
  }
}
