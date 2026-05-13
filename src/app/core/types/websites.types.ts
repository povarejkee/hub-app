import { EnWebsitesStatus } from '@core/enums/websites.enums';
import { IPageV2 } from '@core/utils/pagination/interfaces/IPageV2';

export type TWebsiteStatus = keyof typeof EnWebsitesStatus;

export type TWebsitesQuery = IPageV2;
