import { formatDate } from '@angular/common';
import { EnApp } from '@core/enums/app.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { EnShortLinkStatus } from '@store/modules/short-links/enums/short-links.enum';
import { IShortLinksItem } from '@store/modules/short-links/interfaces/IShortLinks';

export const ShortLinksDB = {
  table: {
    default: {
      columns: [
        new TableColumn({
          columnDef: 'name',
          header: 'Link name',
          locator: 'name',
          cell: (t: IShortLinksItem): string => t.name,
          width: '300px',
          sort: true,
        }),
        new TableColumn({
          columnDef: 'link',
          header: 'Payment URL',
          locator: 'link',
          cell: (t: IShortLinksItem): string => t.shortLinkUrls.shortLink,
          width: '200px',
          sort: false,
        }),
        new TableColumn({
          columnDef: 'status',
          header: 'Status',
          locator: 'status',
          cell: (t: IShortLinksItem): string => t.paymentStatus,
          width: '140px',
          sort: false,
          filter: true,
          filterOption: new TableFilterOption('paymentStatus', {
            controlType: 'select',
            options: [
              new SelectOption(EnShortLinkStatus.Paid, EnShortLinkStatus.Paid),
              new SelectOption(EnShortLinkStatus.Unpaid, EnShortLinkStatus.Unpaid),
            ],
          }),
        }),
        new TableColumn({
          columnDef: 'createdDate',
          header: 'Created Date',
          locator: 'createdDate',
          cell: (t: IShortLinksItem): string =>
            formatDate(t.createdDate, 'dd-MM-yyyy', EnApp.DATE_LOCALE, 'UTC'),
          width: '140px',
          sort: true,
          filter: true,
          filterOption: new TableFilterOption('createdDate', {
            controlType: 'date-range',
          }),
        }),
      ],
    },
    reseller: {
      columns: [
        new TableColumn({
          columnDef: 'name',
          header: 'Link name',
          locator: 'name',
          cell: (t: IShortLinksItem): string => t.name,
          width: '300px',
          sort: true,
        }),
        new TableColumn({
          columnDef: 'merchant',
          header: 'Merchant',
          locator: 'merchant',
          cell: ({
            merchantId,
            merchantName,
          }: IShortLinksItem): { merchantId: string; merchantName: string } => ({
            merchantId,
            merchantName,
          }),
          width: '300px',
        }),
        new TableColumn({
          columnDef: 'link',
          header: 'Payment URL',
          locator: 'link',
          cell: (t: IShortLinksItem): string => t.shortLinkUrls.shortLink,
          width: '200px',
          sort: false,
        }),
        new TableColumn({
          columnDef: 'status',
          header: 'Status',
          locator: 'status',
          cell: (t: IShortLinksItem): string => t.paymentStatus,
          width: '140px',
          sort: false,
          filter: true,
          filterOption: new TableFilterOption('paymentStatus', {
            controlType: 'select',
            options: [
              new SelectOption(EnShortLinkStatus.Paid, EnShortLinkStatus.Paid),
              new SelectOption(EnShortLinkStatus.Unpaid, EnShortLinkStatus.Unpaid),
            ],
          }),
        }),
        new TableColumn({
          columnDef: 'createdDate',
          header: 'Created Date',
          locator: 'createdDate',
          cell: (t: IShortLinksItem): string =>
            formatDate(t.createdDate, 'dd-MM-yyyy', EnApp.DATE_LOCALE, 'UTC'),
          width: '140px',
          sort: true,
          filter: true,
          filterOption: new TableFilterOption('createdDate', {
            controlType: 'date-range',
          }),
        }),
      ],
    },
  },
  details: {
    confirmOptions: {
      title: 'Do you want to deactivate the link?',
      subtitle: 'Inactive links / QR codes cannot accept payments',
      buttons: {
        primary: ['Deactivate'],
        secondary: ['Cancel'],
      },
      closable: true,
      isNegativeAction: true,
      loading: {
        primary: true,
        secondary: false,
      },
      size: 'm',
    },
  },
  notifications: {
    error: 'Something went wrong, please try again later.',
    generateTestCardLink: 'This may take a few seconds. A new tab will open automatically.',
  },
} as const;
