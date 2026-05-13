import { GetRequest, useGet } from '@noda-lib/utils/http';

import { TResellerMerchant } from '../types/merchants.types';

export class MerchantsApiHub {
  public getResellerMerchants$: GetRequest<TResellerMerchant[]> = useGet({
    url: '@/merchants/resellers/search',
    transform: ({ items }: { items: TResellerMerchant[] }) => items,
  });
}
