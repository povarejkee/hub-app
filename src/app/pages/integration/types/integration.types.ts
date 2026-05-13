import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

export type TKey = Pick<IMerchant, 'apiKey' | 'signKey' | 'testApiKey' | 'testSignKey'>;

export type TKeyFields = keyof TKey;
