import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';

export const onboardingLoadingGuard: CanActivateFn = (): UrlTree | boolean => {
  const router: Router = inject(Router);
  const document: Document = inject(DOCUMENT);

  const requiredReferrer: string = '/onboarding/final-review';

  const validReferer: boolean = document.referrer.includes(requiredReferrer);

  if (!validReferer) {
    return router.createUrlTree(['/']);
  }

  return true;
};
