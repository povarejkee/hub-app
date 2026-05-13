import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { EnApp } from '@core/enums/app.enum';
import { AUTH_SERVICE } from '@core/modules/auth/inject/auth.injection';
import { IAuthService } from '@core/modules/auth/interfaces/IAuthService';
import { UtilsStorageService } from '@noda-lib/utils/services';

@Component({
  selector: 'ng-logout',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoutComponent implements OnInit {
  private storage: UtilsStorageService = inject(UtilsStorageService);
  private authService: IAuthService = inject(AUTH_SERVICE);

  ngOnInit(): void {
    this.logout();
  }

  private logout(): void {
    this.storage.removeItem(EnApp.STORAGE_URL_KEY);
    this.authService.logout();
  }
}
