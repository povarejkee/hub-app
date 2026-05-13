import { MsalGuardConfiguration, MsalInterceptorConfiguration } from '@azure/msal-angular';
import { Configuration, InteractionType } from '@azure/msal-browser';
import { IConfig } from '@env';

import { isIE } from './handlers/msal.handlers';

export function getMSALAuthCofiguration(environment: IConfig): Configuration {
  return {
    auth: {
      clientId: environment.APP_AZURE_B2C_CLIENT_ID,
      redirectUri: environment.APP_AZURE_B2C_REDIRECT_URI,
      postLogoutRedirectUri: environment.APP_AZURE_B2C_REDIRECT_URI,
      authority: environment.APP_AZURE_B2C_AUTHORITY,
      knownAuthorities: [
        environment.APP_AZURE_B2C_KNOW_AUTHORITIES,
      ] as string[],
      // cloudDiscoveryMetadata: undefined,
      // authorityMetadata: undefined,
      // navigateToLoginRequestUrl: undefined,
      // clientCapabilities: undefined,
      // protocolMode: undefined,
    },
    cache: {
      cacheLocation: 'sessionStorage',
      storeAuthStateInCookie: isIE(),
    },
  };
}

export function getMSALGuardConfiguration(environment: IConfig): MsalGuardConfiguration {
  return {
    interactionType: InteractionType.Redirect,
    authRequest: {
      scopes: [
        environment.APP_AZURE_B2C_READ_SCOPE,
        environment.APP_AZURE_B2C_WRITE_SCOPE,
      ],
      state: environment.APP_AZURE_B2C_STATE,
    },
  };
}

export function getMSALInterceptorConfiguration(
  environment: IConfig,
): MsalInterceptorConfiguration {
  return {
    interactionType: InteractionType.Redirect,
    protectedResourceMap: new Map([
      [
        environment.APP_HOST,
        [
          environment.APP_AZURE_B2C_READ_SCOPE,
          environment.APP_AZURE_B2C_WRITE_SCOPE,
        ],
      ],
    ]),
  };
}
