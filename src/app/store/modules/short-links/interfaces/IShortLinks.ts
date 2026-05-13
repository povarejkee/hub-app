export interface IShortLinksQuery {
  merchantId?: string;
  paymentStatus?: string;
  name?: string;
  orderBy?: string;
  pageSize?: number;
  pageNumber?: number;
}

export interface IShortLinks {
  items: IShortLinksItem[];
  totalItems: number;
}

export interface IShortLinksItem {
  createdDate: Date;
  id: string;
  isActive: boolean;
  merchantId: string;
  merchantName: string;
  name: string;
  paymentDescription: string;
  paymentStatus: string;
  shortLinkUrls: {
    shortLink: string;
    qrCodeLink: string;
  };
  amount?: 0;
  currency?: string;
}

export interface ICreateShortLink {
  amount: number;
  currency: string;
  merchantId: string;
  name: string;
  paymentDescription: string;
}

export interface ICreateShortLinkFormatted extends Omit<ICreateShortLink, 'amount'> {
  amount: string;
}

export interface IShortLinkActiveStatus {
  isActive: boolean;
  merchantId: string;
}
