import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MsalBroadcastService, MsalService } from '@azure/msal-angular';
import { EventMessage as MsalEventMessage, EventType as MsalEventType } from '@azure/msal-browser';
import { EnApp } from '@core/enums/app.enum';
import { IConfig } from '@env';
import { NodaCollector } from '@noda-lib/collector';
import { InitializeState } from '@noda-lib/utils/initializer';
import { UtilsStorageService } from '@noda-lib/utils/services';
import { filter, take } from 'rxjs/operators';

import { AppImports } from './imports/app.imports';

@Component({
  selector: 'ng-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: AppImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  private initializeStateConfig: IConfig = inject(InitializeState).config();

  private collector: NodaCollector = new NodaCollector(this.initializeStateConfig);

  public title: string = 'Noda pay: Hub';

  constructor(
    private storage: UtilsStorageService,
    private authService: MsalService,
    private broadcastService: MsalBroadcastService,
  ) {
    this.authService.handleRedirectObservable().subscribe();
    this.storage.setItem(EnApp.STORAGE_URL_KEY, window.location.href);

    this.broadcastService.msalSubject$
      .pipe(
        filter(
          (event: MsalEventMessage) => event.eventType === MsalEventType.ACQUIRE_TOKEN_FAILURE,
        ),
        take(1),
      )
      .subscribe(() => {
        // eslint-disable-next-line rxjs/no-ignored-observable
        this.authService.logout();
      });
  }

  public ngOnInit(): void {
    this.collector.init();
  }
}
