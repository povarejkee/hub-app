import { IPhoneDetailsV2 } from '@core/interfaces/IPhoneDetails';

export interface IMerchantsItemContactsFormData {
  businessEmail: string;
  fullName: string;
  personalEmail: string;
  phoneOrWhatsAppNumber: IPhoneDetailsV2;
  telegram: string;
}
