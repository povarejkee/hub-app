import { IPhoneDetailsV2 } from '@core/interfaces/IPhoneDetails';

export interface IContactsFormData {
  businessEmail: string;
  fullName: string;
  phoneOrWhatsAppNumber: IPhoneDetailsV2;
  telegram?: string;
}
