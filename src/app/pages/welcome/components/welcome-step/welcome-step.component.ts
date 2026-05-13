import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Cache } from '@noda-lib/utils/decorators';
import { isEqual } from '@noda-lib/utils/handlers';
import { WelcomeStepStatus } from '@page/welcome/classes/WelcomeStepStatus';
import { EnWelcomeStepStatus } from '@page/welcome/enums/welcome.enums';
import { isWaitingNdaReview, needUploadNda } from '@page/welcome/handlers/welcome.handlers';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { TWelcomeViewStep } from '@page/welcome/types/welcome.types';

import { WelcomeStepImports } from './imports/welcome-step.imports';

@Component({
    selector: 'ng-welcome-step',
    templateUrl: './welcome-step.component.html',
    styleUrls: ['./welcome-step.component.scss'],
    imports: WelcomeStepImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomeStepComponent {
  @Input() public step: TWelcomeViewStep;

  constructor(private router: Router) {}

  @Cache()
  public get isMafStep(): boolean {
    return 'mafStatus' in this.step;
  }

  @Cache()
  public getMafActionButtonText(step: TWelcomeViewStep): string {
    if (needUploadNda(step.params.item)) {
      return 'Upload NDA';
    }

    return 'Fill in Application Form';
  }

  @Cache()
  public getMafActionWaitingText(step: TWelcomeViewStep): string {
    if (isWaitingNdaReview(step.params.item)) {
      return 'Please wait while we review NDA';
    }

    return 'Please wait while we review document';
  }

  @Cache()
  public getWarnDescriptionText(step: TWelcomeViewStep): string {
    if (this.isMafStep) {
      if (needUploadNda(step.params.item)) {
        return 'Please send us the signed NDA document as per your request';
      }

      return 'You will be prompted to fill in this form later when you provide all details above';
    } else {
      return step.params.description;
    }
  }

  @Cache()
  public isShowMafActionButton(step: TWelcomeViewStep): boolean {
    const { mafStatus }: IWelcomeStep = step.params.item;

    return WelcomeStepStatus.isInProgress(mafStatus) || needUploadNda(step.params.item);
  }

  @Cache()
  public isShowMafActionWaiting(step: TWelcomeViewStep): boolean {
    const { mafStatus }: IWelcomeStep = step.params.item;

    return WelcomeStepStatus.isInReview(mafStatus) || isWaitingNdaReview(step.params.item);
  }

  @Cache()
  public isShowNavigationIcon(step: TWelcomeViewStep): boolean {
    const {
      path,
      item: { status },
    } = step.params;
    const isExistPath: boolean = Boolean(path);
    const isDisplayStatus: boolean =
      !WelcomeStepStatus.isInProgress(status) && !WelcomeStepStatus.isDefault(status);

    return isExistPath && isDisplayStatus;
  }

  @Cache()
  public isShowDescription(step: TWelcomeViewStep): boolean {
    if (this.isMafStep) {
      const { mafStatus }: IWelcomeStep = step.params.item;
      const notShowCondition: boolean =
        WelcomeStepStatus.isInReview(mafStatus) || isWaitingNdaReview(step.params.item);

      return !notShowCondition;
    } else {
      switch (step.params.item.status) {
        case EnWelcomeStepStatus.InReview: {
          return false;
        }
        default: {
          return true;
        }
      }
    }
  }

  @Cache()
  public isShowTags(step: TWelcomeViewStep): boolean {
    const { tags, type }: TWelcomeViewStep['params'] = step.params;

    return Boolean(tags) && !isEqual(type, 'success');
  }

  public navigate(step: TWelcomeViewStep): void {
    this.router.navigateByUrl(step.params.path);
  }
}
