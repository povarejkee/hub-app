import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { UtilsStorageService } from '@noda-lib/utils/services';
import { Observable } from 'rxjs';

@Injectable()
export class InviteLinkGuard {
  constructor(
    private router: Router,
    private storage: UtilsStorageService,
  ) {}

  public canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<boolean> | Promise<boolean> | boolean {
    const storageKeys: string[] = this.storage.getKeys('sessionStorage');
    const isExistToken: boolean = storageKeys.some(key => key.includes('b2clogin.com-accesstoken'));

    if (isExistToken) {
      this.router.navigateByUrl('/');

      return false;
    }

    return true;
  }
}
