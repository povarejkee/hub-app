import { inject, Pipe, PipeTransform } from '@angular/core';
import { EnURL } from '@core/enums/app.enum';
import { environment, IConfig } from '@env';
import { joinUrl } from '@noda-lib/utils/handlers';
import { InitializeState } from '@noda-lib/utils/initializer';

import { TUrl } from './types';

@Pipe({
  standalone: true,
  name: 'url',
})
export class UrlPipe implements PipeTransform {
  private initializeStateConfig: IConfig = inject(InitializeState).config();

  transform(value: string, type: TUrl): string {
    switch (type) {
      case 'assets': {
        return joinUrl([this.initializeStateConfig.APP_IMG, value]);
      }
      case 'cdn': {
        return joinUrl([EnURL.CDN, value]);
      }
      case 'country-flag': {
        //  ? value === countryCode
        return `${EnURL.CDN}/flags/${value?.toLocaleLowerCase()}.svg`;
      }
      case 'tui': {
        return `${environment.ASSETS_PATH}/taiga-ui/${value}`;
      }
    }
  }
}
