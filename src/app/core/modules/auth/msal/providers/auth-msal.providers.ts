import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { inject } from '@angular/core';
import {
  MSAL_GUARD_CONFIG,
  MSAL_INSTANCE,
  MSAL_INTERCEPTOR_CONFIG,
  MsalBroadcastService,
  MsalGuard,
  MsalGuardConfiguration,
  MsalInterceptor,
  MsalInterceptorConfiguration,
  MsalService,
} from '@azure/msal-angular';
import { Configuration, PublicClientApplication } from '@azure/msal-browser';
import { DIProvider } from '@noda-lib/utils/handlers';
import { InitializeState } from '@noda-lib/utils/initializer';

import { AUTH_SERVICE } from '../../inject/auth.injection';
import {
  getMSALAuthCofiguration,
  getMSALGuardConfiguration,
  getMSALInterceptorConfiguration,
} from '../msal.configurations';
import { AuthMsalService } from '../services/auth-msal.service';

function MSALInstanceFactory(): PublicClientApplication {
  const configuration: Configuration = getMSALAuthCofiguration(inject(InitializeState).config());

  return new PublicClientApplication(configuration);
}

function MSALGuardFactory(): MsalGuardConfiguration {
  return getMSALGuardConfiguration(inject(InitializeState).config());
}

function MSALInterceptorFactory(): MsalInterceptorConfiguration {
  return getMSALInterceptorConfiguration(inject(InitializeState).config());
}

export const authMsalProviders = [
  DIProvider(MSAL_INSTANCE, MSALInstanceFactory, 'factory', false),
  DIProvider(MSAL_GUARD_CONFIG, MSALGuardFactory, 'factory', false),
  DIProvider(MSAL_INTERCEPTOR_CONFIG, MSALInterceptorFactory, 'factory', false),
  DIProvider(AUTH_SERVICE, AuthMsalService, 'class', false),
  DIProvider(HTTP_INTERCEPTORS, MsalInterceptor),
  MsalGuard,
  MsalService,
  MsalBroadcastService,
];
