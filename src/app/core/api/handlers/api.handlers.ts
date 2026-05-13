import { EnvironmentProviders, inject } from '@angular/core';
import { environment, IConfig } from '@env';
import { CrossAnalyticsService, ICAEnvironment, toHttpHeaders } from '@noda-lib/cross-analytics';
import {
  InitializeHandler,
  InitializeState,
  provideUtilsInitializer,
  withInitializeHandler,
  withInitializeState,
} from '@noda-lib/utils/initializer';
import {
  InterceptorHeaders,
  InterceptorHeadersHandler,
  InterceptorTagsMap,
  provideUtilsInterceptor,
  withHeadersHandler,
  withTagsUrlsMap,
} from '@noda-lib/utils/interceptor';

import { TApiUrl } from '../types/api.types';

export function encryptKey(
  key: string,
  separator: string = '-',
  joinSeparator: string = separator,
): string {
  if (key) {
    const splitKey: string[] = key.split(separator);
    const uncryptParts: number = splitKey.length - 1;
    const lastSymbols: string = key.slice(-uncryptParts);
    const hideParts: string = new Array(uncryptParts).fill('****').join(joinSeparator);

    return `${hideParts}-**${lastSymbols}`;
  }

  return '';
}

export function apiUrl(url: TApiUrl): string {
  return url.replace('@', inject(InitializeState).config().APP_HOST);
}

function initializeFactoryHandler(): InitializeHandler<any> {
  const caService: CrossAnalyticsService = inject(CrossAnalyticsService);

  return (env: IConfig): void => {
    caService?.init(env.APP_LOGGER_SERVICE, env as ICAEnvironment);
  };
}

function tagsMapFactory(): InterceptorTagsMap {
  return {
    '@': inject(InitializeState).config().APP_HOST,
  };
}

function headerFactoryHandler(): InterceptorHeadersHandler {
  return (): InterceptorHeaders => {
    const caService: CrossAnalyticsService = inject(CrossAnalyticsService, { optional: true });

    if (!caService?.getUserInfo()) {
      return { headers: {} };
    }

    return { headers: toHttpHeaders(caService.getUserInfo()) };
  };
}

export function provideUtilsApi(): EnvironmentProviders[] {
  return [
    provideUtilsInitializer(
      environment,
      withInitializeState(),
      withInitializeHandler(initializeFactoryHandler),
    ),
    provideUtilsInterceptor(
      withTagsUrlsMap(tagsMapFactory),
      withHeadersHandler(headerFactoryHandler, 'factory'),
    ),
  ];
}
