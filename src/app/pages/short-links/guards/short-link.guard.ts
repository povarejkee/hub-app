import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { AccountController } from '@store/modules/account/account.controller';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ShortLinksGuard {
  private rootStore: Store<RootStore> = useRootStore();

  constructor(
    private accountController: AccountController,
    private router: Router,
  ) {}

  public canActivate():
    | Observable<UrlTree | boolean>
    | Promise<UrlTree | boolean>
    | UrlTree
    | boolean {
    const merchantSubscription$: Observable<IMerchant> = this.rootStore.store.get('accountMerchant')
      ? this.rootStore.store.toRx('accountMerchant')
      : this.loadAccountMerchant();

    return merchantSubscription$.pipe(
      map((merchant: IMerchant) => {
        const [shortLinksFeatures]: (boolean | number)[] = merchant?.merchantFeatures ?? [];

        return Boolean(shortLinksFeatures) || this.router.createUrlTree(['/']);
      }),
    );
  }

  private loadAccountMerchant(): Observable<IMerchant> {
    return this.accountController.getAccountMerchant();
  }
}
