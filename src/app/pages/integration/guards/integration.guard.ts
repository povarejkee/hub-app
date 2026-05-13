import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { MsalService } from '@azure/msal-angular';
import type { IConfig } from '@env';
import { InitializeState } from '@noda-lib/utils/initializer';
import { defer, iif, Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

export const integrationGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
) => {
  if (!state.url.startsWith('/integration')) {
    return true;
  }

  const router: Router = inject(Router);
  const msalService: MsalService = inject(MsalService);
  const config: IConfig = inject(InitializeState).config();

  const hasAccounts = (): boolean => msalService.instance.getAllAccounts().length > 0;
  const trySsoSilent = (): Observable<boolean> =>
    defer(() =>
      msalService.instance.ssoSilent({
        scopes: [config.APP_AZURE_B2C_READ_SCOPE],
        prompt: 'none',
      }),
    ).pipe(
      map(hasAccounts),
      catchError(() => of(false)),
    );

  return defer(() => msalService.instance.initialize()).pipe(
    catchError(() => of(false)),
    switchMap(() => iif(hasAccounts, of(true), trySsoSilent())),
    map(
      (isAuthenticated: boolean) => isAuthenticated || router.createUrlTree(['/outer-integration']),
    ),
  );
};
