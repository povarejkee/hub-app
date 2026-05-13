import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideUtilsApi } from '@core/api/handlers/api.handlers';
import { authMsalProviders } from '@core/modules/auth/msal/providers/auth-msal.providers';
import { provideCustomIcons } from '@core/modules/providers/icons.provider';
import { environment } from '@env';
import { AssetsRootModule, provideAssetsLibrary } from '@noda-lib/assets';
import { provideFormErrorsMap } from '@noda-lib/assets/form';
import { AssetsThemeModule } from '@noda-lib/assets/theme';
import { provideCrossAnalytics } from '@noda-lib/cross-analytics';
import { provideRootApiHub } from '@noda-lib/utils/http';
import { provideRootStore } from '@noda-lib/utils/store';
import { RootStore } from '@store/store/classes/Store.model';
import { apiStoreProviders } from '@store/store/providers/api.store.providers';
import { controllersStoreProviders } from '@store/store/providers/controllers.store.providers';
import { tuiAssetsPathProvider, tuiDateFormatProvider } from '@taiga-ui/core';

import { RootApiHub } from './api';
import { appRoutingProviders } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRootStore(RootStore),
    provideRootApiHub(RootApiHub),
    ...apiStoreProviders,
    ...controllersStoreProviders,
    appRoutingProviders,
    provideAssetsLibrary(),
    provideUtilsApi(),
    provideCustomIcons(),
    provideFormErrorsMap({
      multiEmailPattern: 'At least one of the emails is invalid',
      duplicateMultiEmails: 'Remove duplicate emails',
    }),
    tuiDateFormatProvider({ separator: '-' }),
    provideCrossAnalytics(),
    ...authMsalProviders,
    provideAnimations(),
    BrowserModule,
    AssetsRootModule,
    provideHttpClient(withInterceptorsFromDi()),
    importProvidersFrom(AssetsThemeModule.forRoot()),
    tuiAssetsPathProvider(`${environment.ASSETS_PATH}/taiga-ui/icons`),
  ],
};
