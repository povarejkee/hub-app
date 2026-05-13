import { CacheRequest, useCache } from '@noda-lib/utils/http';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import type { TuiCountryIsoCode } from '@taiga-ui/i18n';

export class CacheHub {
  public phoneCountryCodes$: CacheRequest<TuiCountryIsoCode[]> = useCache(
    '@/reference/phoneCountryCodes',
  );

  public countries$: CacheRequest<ICountryV2[]> = useCache('@/reference/countries');
}
