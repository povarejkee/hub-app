import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { EnMerchantStatus } from '@store/modules/merchants/enums/merchants.enums';
import { IReseller } from '@store/modules/merchants/interfaces/IReseller';

export const MyMerchantsDB = {
  table: {
    columns: [
      new TableColumn({
        columnDef: 'email',
        header: 'Email',
        cell: (r: IReseller) => r.email,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('email', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'name',
        header: 'Legal name',
        cell: (r: IReseller) => r.name,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('name', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'service',
        header: 'Service name',
        cell: (r: IReseller) => r.service,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('service', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'url',
        header: 'URL',
        cell: (r: IReseller) => r.url,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('url', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',
        cell: (r: IReseller) => {
          return EnMerchantStatus[r.status];
        },
        sort: true,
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
    ],
  },
} as const;
