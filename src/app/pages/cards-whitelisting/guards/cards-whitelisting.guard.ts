import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  createUrlTreeFromSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountController } from '@store/modules/account/account.controller';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { MerchantsController } from '@store/modules/merchants/merchants.controller';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable, of } from 'rxjs';
import { map, switchMap, take } from 'rxjs/operators';

import { TWhitelistingRouteData } from '../types/cards-whitelisting.types';

@Injectable()
export class CardsWhitelistingGuard implements CanActivate, CanActivateChild {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(
    private accountController: AccountController,
    private merchantsController: MerchantsController,
    private router: Router,
  ) {}

  public canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<UrlTree | boolean> | Promise<UrlTree | boolean> | UrlTree | boolean {
    const { merchantStoreKey } = route.data as TWhitelistingRouteData;

    return this.rootStore.store.toRx(merchantStoreKey).pipe(
      take(1),
      switchMap((merchant: IMerchant) => {
        if (merchant) {
          return of(merchant);
        }

        return this.loadMerchant(route);
      }),
      map((merchant: IMerchant) => {
        if (!merchant.useCard) {
          return this.createUrlTree(route);
        }

        return true;
      }),
    );
  }

  public canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<UrlTree | boolean> | Promise<UrlTree | boolean> | UrlTree | boolean {
    return this.canActivate(childRoute, state);
  }

  private loadMerchant(route: ActivatedRouteSnapshot): Observable<IMerchant> {
    if ((route.data as TWhitelistingRouteData).merchantStoreKey === 'accountMerchant') {
      return this.accountController.getAccountMerchant();
    }

    return this.merchantsController.getMerchantById(route.params.id);
  }

  private createUrlTree(route: ActivatedRouteSnapshot): UrlTree {
    if ((route.data as TWhitelistingRouteData).merchantStoreKey === 'accountMerchant') {
      return this.router.createUrlTree(['/account']);
    }

    return createUrlTreeFromSnapshot(route, ['../']);
  }
}
