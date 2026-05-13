import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';

import { WelcomeStepStatus } from '../classes/WelcomeStepStatus';
import { EnPaymentCurrencyLocations } from '../enums/welcome.enums';

export function needUploadNda(step: IWelcomeStep): boolean {
  const { mafStatus, ndaStatus }: IWelcomeStep = step;

  return WelcomeStepStatus.isCompleted(mafStatus) && WelcomeStepStatus.isInProgress(ndaStatus);
}

export function isWaitingNdaReview(step: IWelcomeStep): boolean {
  const { mafStatus, ndaStatus }: IWelcomeStep = step;

  return WelcomeStepStatus.isCompleted(mafStatus) && WelcomeStepStatus.isInReview(ndaStatus);
}

export function getCurrencyByLocationId(locationId: number): string {
  return EnPaymentCurrencyLocations[locationId] || 'EUR';
}
