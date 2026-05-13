import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { titlecase } from '@noda-lib/utils/handlers';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { EnMerchantStatus } from '@store/modules/merchants/enums/merchants.enums';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { EnUserRole } from '@store/modules/users/enums/users.enums';

export const MerchantsDB = {
  table: {
    'add-merchants': {
      roles: [
        new SelectOption('Merchant', 'Merchant'),
        new SelectOption('Reseller', 'Reseller'),
      ],
    },
    columns: [
      new TableColumn({
        columnDef: 'merchantName',
        header: 'Merchant name',
        cell: (m: IMerchant) => m.merchantName,
        filter: true,
        filterOption: new TableFilterOption('merchantName', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'name',
        header: 'Legal name',
        cell: (m: IMerchant) => m.name,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('name', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'registrationNumber',
        header: 'Registration number',
        cell: (m: IMerchant) => m.registrationNumber,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('registrationNumber', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      // new TableColumn({
      //   columnDef: 'routingNumber',
      //   header: 'Routing number',
      //   cell: (t: IMerchant) => t.routingNumber,
      //   sort: true,
      //   filter: true,
      //   filterOption: new TableFilterOption('routingNumber', {
      //     controlType: 'input-text',
      //     type: 'text',
      //     mask: '0*',
      //   }),
      // }),
      // new TableColumn({
      //   columnDef: 'sortCode',
      //   header: 'Sort code',
      //   cell: (t: IMerchant) => t.sortCode,
      //   sort: true,
      //   filter: true,
      //   filterOption: new TableFilterOption('sortCode', {
      //     controlType: 'input-text',
      //     type: 'text',
      //     mask: '0*',
      //   }),
      // }),
      // new TableColumn({
      //   columnDef: 'iban',
      //   header: 'IBAN',
      //   cell: (t: IMerchant) => t.iban,
      //   sort: true,
      //   filter: true,
      //   filterOption: new TableFilterOption('iban', {
      //     controlType: 'input-text',
      //     type: 'text',
      //     mask: 'A*',
      //   }),
      // }),
      new TableColumn({
        columnDef: 'role',
        header: 'Role',
        cell: (t: IMerchant) => EnUserRole[t.role],
        filter: true,
        filterOption: new TableFilterOption('role', {
          controlType: 'select',
          options: [
            new SelectOption('Administrator', EnUserRole.Administrator),
            new SelectOption('Merchant', EnUserRole.Merchant),
            new SelectOption('Reseller', EnUserRole.Reseller),
            new SelectOption('Sale', EnUserRole.Sale),
            new SelectOption('Refund', EnUserRole.Refund),
            new SelectOption('Support', EnUserRole.Support),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',
        cell: (t: IMerchant) => {
          return EnMerchantStatus[t.status];
        },
        filter: true,
        filterOption: new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption('Pending approval', EnMerchantStatus['Pending approval']),
            new SelectOption('Approved', EnMerchantStatus.Approved),
            new SelectOption('Blocked', EnMerchantStatus.Blocked),
            new SelectOption('Onboarding', EnMerchantStatus.Onboarding),
            new SelectOption('Pre-approved', EnMerchantStatus['Pre-approved']),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'documentsStatus',
        header: 'Documents status',
        cell: (t: IMerchant) => {
          return EnDocumentsStatus[t.documentsStatus];
        },
        filter: true,
        filterOption: new TableFilterOption('documentsStatus', {
          controlType: 'select',
          options: [
            new SelectOption(EnDocumentsStatus[0], EnDocumentsStatus['Not requested']),
            new SelectOption(EnDocumentsStatus[1], EnDocumentsStatus.Requested),
            new SelectOption(EnDocumentsStatus[2], EnDocumentsStatus['In review']),
            new SelectOption(EnDocumentsStatus[3], EnDocumentsStatus.Done),
            new SelectOption(EnDocumentsStatus[4], EnDocumentsStatus.Rejected),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'isActive',
        header: 'Is Active',
        cell: (t: IMerchant) => {
          return titlecase(String(t.isActive));
        },
        filter: true,
        filterOption: new TableFilterOption('isActive', {
          controlType: 'select',
          options: [
            new SelectOption('Yes', true),
            new SelectOption('No', false),
          ],
        }),
      }),
    ],
  },
} as const;
