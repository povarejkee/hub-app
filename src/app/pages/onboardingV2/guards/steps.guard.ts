import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateChildFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { GetRequest } from '@noda-lib/utils/http';
import { IOnboarding } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { TStep } from '@store/modules/onboardingV2/types';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { RootApiHub } from 'src/app/api';

import { StepperUtils } from '../classes/StepperUtils';

const processStepsData = (
  steps: TStep[],
  targetStep: string,
  router: Router,
): UrlTree | boolean => {
  const targetStepIndex: number = StepperUtils.findTargetStepIndex(
    steps,
    (step: TStep) => StepperUtils.getStepPath(step.name) === targetStep,
  );
  const firstIncompleteStepIndex: number = steps.findIndex(StepperUtils.isStepIncomplete);

  const isStepNotAllowed: boolean =
    targetStepIndex > firstIncompleteStepIndex && firstIncompleteStepIndex !== -1;

  if (isStepNotAllowed) {
    return router.createUrlTree([
      '/onboarding',
      StepperUtils.getStepPath(steps[firstIncompleteStepIndex].name),
    ]);
  }

  return true;
};

export const stepStatusGuard: CanActivateChildFn = (
  childRoute: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
): Observable<UrlTree | boolean> => {
  const router: Router = inject(Router);
  const onboarding: GetRequest<IOnboarding> = inject(RootApiHub).onboarding$;

  const targetStep: string = childRoute.routeConfig?.path?.toLowerCase();
  const initialStep: string = 'application';

  if (targetStep === initialStep || !targetStep) {
    return of(true);
  }

  return onboarding.load().pipe(
    filter(Boolean),
    map((data: IOnboarding) => processStepsData(data.steps, targetStep, router)),
  );
};
