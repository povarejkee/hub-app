import { Inject, Injectable } from '@angular/core';
import { CrossAnalyticsService, toGTMOptions } from '@noda-lib/cross-analytics';
import { TWindowDocument, WINDOW } from '@noda-lib/utils/injection';
import { UtilsStorageService } from '@noda-lib/utils/services';

import { GoogleEvent } from './classes/GoogleEvent';
import { EnGoogle } from './enums/google.enums';

@Injectable({
  providedIn: 'root',
})
export class GoogleAnalyticsService {
  private dataLayer: GoogleEvent[];

  constructor(
    @Inject(WINDOW) private window: TWindowDocument,
    private storage: UtilsStorageService,
    private caService: CrossAnalyticsService,
  ) {
    this.init();
  }

  private init(): void {
    // @ts-expect-error
    if (!this.window.dataLayer) {
      // @ts-expect-error
      this.window.dataLayer = [];
    }

    // @ts-expect-error
    this.dataLayer = this.window.dataLayer;
  }

  public generateEvent(options: Partial<GoogleEvent>): GoogleEvent {
    return new GoogleEvent(options);
  }

  public updateLayer(options: Partial<GoogleEvent>): void {
    const event: GoogleEvent = this.generateEvent(options);

    // TODO: когда добавите либы аналитики, используйте токен для пробрасывания этих опций
    // описание токены есть в документации
    event.patchOptions(toGTMOptions(this.caService.getUserInfo()));

    this.dataLayer.push(event);
    this.storage.removeItem(EnGoogle.STORAGE_KEY);
  }
}
