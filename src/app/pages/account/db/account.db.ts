/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { formatDate } from '@angular/common';
import { ListOption } from '@core/classes/ListOption';
import { EnApp } from '@core/enums/app.enum';
import { IWebsite } from '@core/interfaces/IWebsite';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableColumnV2 } from '@core/ui/table-v2/classes/TableColumnV2';
import { suffix } from '@noda-lib/utils/handlers';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';

export const AccountDB = {
  company: {
    asyncValidationProperties: [
      'name',
      'registrationnumber',
    ],
  },
  navigation: {
    excludedRolesOptions: {
      Administrator: ['settings'],
      Sale: ['settings'],
      Support: ['settings'],
    },
    options: [
      new ListOption({ title: 'Company details', url: 'company' }),
      new ListOption({ title: 'Websites', url: 'websites' }),
      new ListOption({ title: 'Bank Account', url: 'c2b' }),
      new ListOption({ title: 'Application', url: 'application' }),
      new ListOption({ title: 'Legal docs', url: 'legal_docs' }),
      new ListOption({ title: 'Agreement', url: 'agreement' }),
      new ListOption({ title: 'Settings', url: 'settings' }),
    ],
  },
  websites: {
    table: {
      columns: [
        new TableColumnV2({
          prop: 'url',
          name: 'URL',
          cell: ({ url }: IWebsite) => url,
          minWidth: 206,
          maxWidth: 206,
        }),
        new TableColumnV2({
          prop: 'createdAt',
          name: 'Date added',
          cell: ({ createdAt }: IWebsite) => formatDate(createdAt, 'dd-MM-yyyy', EnApp.DATE_LOCALE),
          minWidth: 123,
          maxWidth: 123,
          sort: true,
        }),
        new TableColumnV2({
          prop: 'systemId',
          name: 'Shop ID',
          cell: ({ id }: IWebsite) => id,
          copy: true,
          hint: 'Pass this value in the shopId field when making API calls',
          minWidth: 332,
          maxWidth: 332,
        }),
        new TableColumnV2({
          prop: 'status',
          name: 'Status',
          cell: ({ status }: IWebsite) => status,
          width: 208,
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
      header: 'Your websites',
    },
  },
  documents: {
    'table-options': [
      new TableColumn({
        columnDef: 'name',
        header: 'Name',

        cell: (m: IDocument) => (m.deleteAllowed ? m.name : suffix(m.name, ' *')),
        type: 'default',
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',

        cell: (m: IDocument) => EnDocumentsStatus[m.status],
        type: 'status',
      }),
      new TableColumn({
        columnDef: 'url',
        header: 'File and initial comment',

        cell: (m: IDocument) => m.url?.split('/').pop() ?? null,
        type: 'file',
      }),
    ],
  },
} as const;
