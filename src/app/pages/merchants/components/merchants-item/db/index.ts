import { formatDate } from '@angular/common';
import { ListOption } from '@core/classes/ListOption';
import { EnApp, EnURL } from '@core/enums/app.enum';
import { IApplication } from '@core/interfaces/IApplication';
import { IOption } from '@core/interfaces/IOption';
import { IWebsite } from '@core/interfaces/IWebsite';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TApplicationStatus } from '@core/types/application.types';
import { TWebsiteStatus } from '@core/types/websites.types';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableColumnV2 } from '@core/ui/table-v2/classes/TableColumnV2';
import { Store } from '@noda-lib/utils/store';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { RootStore } from '@store/store/classes/Store.model';

export const MerchantsItemDB = {
  company: {
    asyncValidationProperties: [
      'name',
      'registrationnumber',
    ],
  },
  columns: [
    new TableColumn({
      columnDef: 'name',
      header: 'Name',
      cell: (d: IDocument): string => d.name,
    }),
    new TableColumn({
      columnDef: 'status',
      header: 'Status',
      cell: (d: IDocument): EnDocumentsStatus => d.status,
    }),
    new TableColumn({
      columnDef: 'url',
      header: 'File',
      cell: (d: IDocument): string => d.url,
    }),
    new TableColumn({
      columnDef: 'actions',
      header: 'Actions',
    }),
  ],
  item: {
    navigation: {
      excludedRolesOptions: {
        Administrator: (
          options: IOption<['title', 'url']>[],
          rootStore: Store<RootStore>,
        ): IOption<['title', 'url']>[] => {
          const merchant: IMerchant = rootStore.store.get('merchant');

          return !merchant?.useCard
            ? options.filter(o => o.params.url !== 'cards-whitelisting')
            : options;
        },
        Sale: ['cards-whitelisting', 'c2b', 'limits'],
        Refund: ['cards-whitelisting'],
        Reseller: ['cards-whitelisting'],
        Merchant: ['cards-whitelisting'],
        Support: ['cards-whitelisting'],
      },
      options: [
        new ListOption({ title: 'Company details', url: 'company' }),
        new ListOption({ title: 'Websites', url: 'websites' }),
        new ListOption({ title: 'Bank Account', url: 'c2b' }),
        new ListOption({ title: 'Legal docs', url: 'legal-docs' }),
        new ListOption({ title: 'NDA', url: 'nda' }),
        new ListOption({ title: 'Application', url: 'application' }),
        new ListOption({ title: 'Agreement', url: 'agreement' }),
        new ListOption({ title: 'Contacts', url: 'contacts' }),
        new ListOption({ title: 'Transactions', url: 'transactions' }),
        new ListOption({ title: 'Countries', url: 'countries' }),
        new ListOption({ title: 'Limits', url: 'limits' }),
        // new ListOption({
        //   title: 'Cards Whitelisting',
        //   url: 'cards-whitelisting',
        // }),
      ],
    },
    merchant: {
      controls: [
        new ListOption({
          controlName: 'name',
          label: 'Legal name',
          required: true,
        }),
        new ListOption({
          controlName: 'registrationNumber',
          label: 'Registration number',
          required: true,
        }),
        new ListOption({
          controlName: 'industryType',
          label: 'Business Industry',
          required: true,
          type: 'autocomplete',
        }),
        new ListOption({
          controlName: 'country',
          label: 'Registered country',
          required: true,
          type: 'autocomplete',
        }),
      ],
    },
    websites: {
      table: {
        columns: [
          new TableColumnV2({
            prop: 'url',
            name: 'URL',
            cell: ({ url }: IWebsite): string => url,
            minWidth: 206,
            maxWidth: 206,
          }),
          new TableColumnV2({
            prop: 'createdAt',
            name: 'Date added',
            cell: ({ createdAt }: IWebsite): string =>
              formatDate(createdAt, 'dd-MM-yyyy', EnApp.DATE_LOCALE),
            minWidth: 123,
            maxWidth: 123,
            sort: true,
          }),
          new TableColumnV2({
            prop: 'systemId',
            name: 'Shop ID',
            cell: ({ id }: IWebsite): string => id,
            copy: true,
            hint: 'Pass this value in the shopId field when making API calls',
            minWidth: 332,
            maxWidth: 332,
          }),
          new TableColumnV2({
            prop: 'status',
            name: 'Status',
            cell: ({ status }: IWebsite): TWebsiteStatus => status,
            width: 135,
          }),
          new TableColumnV2({
            prop: 'comment',
            name: 'Comment',
            cell: ({ comment }: IWebsite): string => comment,
            width: 212,
          }),
          new TableColumnV2({
            prop: 'actions',
            name: '',
            minWidth: 40,
            maxWidth: 40,
          }),
        ],
        emptyMessage: {
          icon: 'language-2',
          message: 'No websites added',
        },
        header: 'Added websites',
      },
    },
    application: {
      table: {
        default: {
          columns: [
            new TableColumnV2({
              prop: 'name',
              name: 'Name',
              cell: (_: IApplication): string => 'Application',
              width: 258,
            }),
            new TableColumnV2({
              prop: 'status',
              name: 'Status',
              cell: ({ status }: IApplication): TApplicationStatus => status,
              minWidth: 258,
              maxWidth: 258,
            }),
            new TableColumnV2({
              prop: 'file',
              name: '',
              cell: ({ file, juroUrl }: IApplication) => ({
                file,
                juroUrl,
              }),
              minWidth: 258,
              maxWidth: 258,
            }),
          ],
          emptyMessage: {
            message: 'Nothing here yet',
          },
        },
        actions: {
          columns: [
            new TableColumnV2({
              prop: 'name',
              name: 'Name',
              cell: (_: IApplication): string => 'Application',
              width: 147,
            }),
            new TableColumnV2({
              prop: 'status',
              name: 'Status',
              cell: ({ status }: IApplication): TApplicationStatus => status,
              minWidth: 147,
              maxWidth: 147,
            }),
            new TableColumnV2({
              prop: 'file',
              name: '',
              cell: ({ file, juroUrl }: IApplication) => ({
                file,
                juroUrl,
              }),
              minWidth: 255,
              maxWidth: 255,
            }),
            new TableColumnV2({
              prop: 'actions',
              name: 'Actions',
              cell: ({ file, juroUrl }: IApplication) => ({
                file,
                juroUrl,
              }),
              minWidth: 224,
              maxWidth: 224,
            }),
          ],
          emptyMessage: {
            message: 'Nothing here yet',
          },
        },
      },
    },
    legalDocs: {
      'table-options': [
        new TableColumn({
          columnDef: 'name',
          header: 'Name',
          cell: (m: IDocument): string => m.name,
        }),
        new TableColumn({
          columnDef: 'url',
          header: 'File',
          cell: (m: IDocument): string => m.url?.split('/').pop() ?? null,
          type: 'file',
        }),
        new TableColumn({
          columnDef: 'comment',
          header: 'Comment',
          cell: (m: IDocument): number => m.commentsCount,
        }),
        new TableColumn({
          columnDef: 'status',
          header: 'Status',
          cell: (m: IDocument): string => EnDocumentsStatus[m.status],
          payload: [
            new SelectOption(EnDocumentsStatus[1], EnDocumentsStatus.Requested),
            new SelectOption(EnDocumentsStatus[2], EnDocumentsStatus['In review']),
            new SelectOption(EnDocumentsStatus[3], EnDocumentsStatus.Done),
            new SelectOption(EnDocumentsStatus[4], EnDocumentsStatus.Rejected),
          ],
        }),
        new TableColumn({
          columnDef: 'actions',
          header: 'Actions',
          cell: (m: IDocument): IDocument => m,
          type: 'actions',
        }),
      ],
    },
  },
  statuses: [
    'Approved',
    'PendingApproval',
    'Blocked',
    'PreApproved',
  ],
  noManager: {
    id: null as string | null,
    name: "No manager / Don't know",
    photoUri: `${EnURL.CDN}/storage/projects/hub/images/user.webp`,
  },
} as const;
