import { Provider } from '@angular/core';
import { provideApiHub } from '@noda-lib/utils/http';
import { tuiInputPhoneInternationalOptionsProvider } from '@taiga-ui/kit';
import { defer } from 'rxjs';
import { CacheHub } from 'src/app/api/cache.api.hub';

export const FormPhoneNumberProviders: Provider[] = [
  tuiInputPhoneInternationalOptionsProvider({
    metadata: defer(async () => import('libphonenumber-js/max/metadata').then(m => m.default)),
    separator: '-',
  }),
  provideApiHub(CacheHub),
];
