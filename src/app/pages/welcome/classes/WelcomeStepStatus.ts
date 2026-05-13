import { EnWelcomeStepStatus } from '../enums/welcome.enums';

export class WelcomeStepStatus {
  static isDefault(status: number): boolean {
    return status === EnWelcomeStepStatus.Default;
  }
  static isInProgress(status: number): boolean {
    return status === EnWelcomeStepStatus.InProgress;
  }

  static isInReview(status: number): boolean {
    return status === EnWelcomeStepStatus.InReview;
  }

  static isCompleted(status: number): boolean {
    return status === EnWelcomeStepStatus.Completed;
  }
}
