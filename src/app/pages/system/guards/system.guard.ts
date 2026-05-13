import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  createUrlTreeFromSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { TRolesData } from '@core/ui/roles/types/roles-data.type';
import { CrossAnalyticsService } from '@noda-lib/cross-analytics';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { EnOnboardingStatus } from '@page/onboardingV2/enums/onboarding.enum';
import { IOnboarding } from '@store/modules/onboardingV2/interfaces/onboarding.interface';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { TUserRole } from '@store/modules/users/types/users.types';
import { UsersController } from '@store/modules/users/users.controller';
import { RootStore } from '@store/store/classes/Store.model';
import { combineLatest, Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { RootApiHub } from 'src/app/api';
import {
  INavFeatures,
  TAllFeatureKeys,
  TExtraFeatureKeys,
  TFeatureKeys,
} from 'src/app/api/interfaces/nav-sidebar.interface';

import { SystemDB } from '../db/system.db';
import { TNavOption } from '../types/system.types';

const redirectCondition = (
  currentRole: TUserRole,
  route: ActivatedRouteSnapshot,
  router: Router,
): UrlTree => {
  const { redirectUrl, redirectRelative }: TRolesData = route.data as TRolesData;

  if (redirectUrl) {
    return redirectRelative
      ? createUrlTreeFromSnapshot(route, redirectUrl)
      : router.createUrlTree(redirectUrl);
  }

  const defaultRedirectUrl: string = currentRole === 'Support' ? '/transactions' : '/';

  return router.createUrlTree([defaultRedirectUrl]);
};

const roleCondition = (
  currentRole: TUserRole,
  route: ActivatedRouteSnapshot,
  router: Router,
): UrlTree | boolean => {
  const { type, roles }: TRolesData = route.data as TRolesData;

  const isCurrentRoleAllowed: boolean = roles.includes(currentRole);
  const isAllowedPath: boolean = type === 'allow' ? isCurrentRoleAllowed : !isCurrentRoleAllowed;

  return isAllowedPath || redirectCondition(currentRole, route, router);
};

const getFeatureNameByPath = (routePath: string, navOptions: TNavOption[]): TAllFeatureKeys => {
  const normalizedPath: string = `/${routePath}`;

  const navOptionId: TAllFeatureKeys = navOptions.find(
    option => option.params.url === normalizedPath,
  )?.id as TAllFeatureKeys;

  return navOptionId ?? null;
};

const shouldRedirectToOnboarding = (onboardingInfo: IOnboarding, routePath: string): boolean => {
  const onboardingStatus: EnOnboardingStatus = onboardingInfo?.status;
  const onboardingCompletedStatuses: EnOnboardingStatus[] = [
    EnOnboardingStatus.Completed,
    EnOnboardingStatus.InReview,
  ];
  const isOnboardingRejected: boolean = onboardingStatus === EnOnboardingStatus.Rejected;
  const isOnboardingInCompletedStatus: boolean =
    onboardingCompletedStatuses.includes(onboardingStatus);
  const shouldRedirect: boolean =
    (routePath === '' || routePath === '/') &&
    !(isOnboardingRejected || isOnboardingInCompletedStatus);

  return shouldRedirect;
};

const resolveRouteAccess = (
  user: IUser,
  menuOptions: INavFeatures,
  onboardingInfo: IOnboarding,
  route: ActivatedRouteSnapshot,
  router: Router,
): UrlTree | boolean => {
  const routePath: string = route.routeConfig?.path || '';

  if (shouldRedirectToOnboarding(onboardingInfo, routePath)) {
    return router.createUrlTree(['/onboarding']);
  }

  const { type, roles }: TRolesData = route.data as TRolesData;
  const currentRole: TUserRole = EnUserRole[user.role] as TUserRole;

  if (type && roles?.length) {
    return roleCondition(currentRole, route, router);
  }

  const options: TNavOption[] = getDataFromDB(SystemDB, [
    'nav',
    'options',
  ]);
  const featureName: TAllFeatureKeys = getFeatureNameByPath(routePath, options);

  if (!featureName) {
    return router.createUrlTree(['/']);
  }

  const hasAccess: boolean =
    menuOptions.features[featureName as TFeatureKeys] ||
    menuOptions.extraFeatures[featureName as TExtraFeatureKeys];

  if (!hasAccess) {
    return redirectCondition(currentRole, route, router);
  }

  return true;
};

export const systemGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
): Observable<UrlTree | boolean> => {
  const router: Router = inject(Router);
  const userController: UsersController = inject(UsersController);
  const caService: CrossAnalyticsService = inject(CrossAnalyticsService);
  const rootApiHub: RootApiHub = inject(RootApiHub);

  const rootStore: Store<RootStore> = useRootStore();

  const userSubscription$: Observable<IUser> = rootStore.store.get('user')
    ? rootStore.store.toRx('user')
    : userController.getCurrentUser();

  return caService.selectUserInfo().pipe(
    switchMap(() =>
      combineLatest([
        userSubscription$,
        rootApiHub.menuItems$.load(),
        rootApiHub.onboarding$.load(),
      ]),
    ),
    map(
      ([
        user,
        menuOptions,
        onboardingInfo,
      ]: [
        IUser,
        INavFeatures,
        IOnboarding,
      ]) => resolveRouteAccess(user, menuOptions, onboardingInfo, route, router),
    ),
  );
};
