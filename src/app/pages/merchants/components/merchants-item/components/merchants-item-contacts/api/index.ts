import { ValueFormatter } from '@core/classes/ValueFormatter';
import { GetRequest, PutRequest, UrlOptions, useGet, usePut } from '@noda-lib/utils/http';

import { IMerchantsItemContactsFormData } from '../interfaces';

type TMerchantIdUrlOptions = UrlOptions<{ merchantId: string }>;

export class MerchantsItemContactsApiHub {
  public getContacts$: GetRequest<IMerchantsItemContactsFormData, TMerchantIdUrlOptions> = useGet({
    url: '@/merchants/{{merchantId}}/contacts',
    transform: this.transformModelToFormData,
  });

  public saveContacts$: PutRequest<
    IMerchantsItemContactsFormData,
    IMerchantsItemContactsFormData,
    TMerchantIdUrlOptions
  > = usePut({
    url: '@/merchants/{{merchantId}}/contacts',
    transform: this.transformModelToFormData,
  });

  private transformModelToFormData(
    contacts: IMerchantsItemContactsFormData,
  ): IMerchantsItemContactsFormData {
    const contactsCopy: IMerchantsItemContactsFormData = { ...contacts };

    if (contactsCopy.phoneOrWhatsAppNumber.countryCode) {
      contactsCopy.phoneOrWhatsAppNumber.phoneNumber ??= '';
    } else {
      contactsCopy.phoneOrWhatsAppNumber.phoneNumber = '';
      contactsCopy.phoneOrWhatsAppNumber.countryCode = 'GB';
    }

    return {
      ...contactsCopy,
      telegram: ValueFormatter.telegram(contacts.telegram, 'add'),
    };
  }
}
