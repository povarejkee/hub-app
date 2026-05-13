import { ValueFormatter } from '@core/classes/ValueFormatter';
import { GetRequest, PutRequest, useGet, usePut } from '@noda-lib/utils/http';

import { IContactsFormData } from '../interfaces';

export class ContactsApiHub {
  public getContacts$: GetRequest<IContactsFormData> = useGet({
    url: '@/settings/contacts',
    transform: this.transformModelToFormData,
  });
  public saveContacts$: PutRequest<IContactsFormData, IContactsFormData> = usePut({
    url: '@/settings/contacts',
    transform: this.transformModelToFormData,
  });

  private transformModelToFormData(contacts: IContactsFormData): IContactsFormData {
    const contactsCopy: IContactsFormData = { ...contacts };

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
