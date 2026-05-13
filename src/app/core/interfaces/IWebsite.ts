import { TWebsiteStatus } from '@core/types/websites.types';

export interface IWebsite {
  url: string;
  comment?: string;
  createdAt?: string;
  id?: string;
  status?: TWebsiteStatus;
}
