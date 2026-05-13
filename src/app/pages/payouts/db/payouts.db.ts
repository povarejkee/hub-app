import { formatDate, formatNumber } from '@angular/common';
import { EnApp } from '@core/enums/app.enum';
import { EnCurrency } from '@core/enums/currency.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import {
  EnPayoutMethod,
  EnPayoutRejectReason,
  EnPayoutStatus,
} from '@store/modules/payouts/enums/payouts.store.enums';
import { IPayout } from '@store/modules/payouts/interfaces/IPayout';
import { EnReportNotification } from '@store/modules/reports/enums/reports.enums';
import { TCurrency } from '@store/types/store.types';

export const PayoutsDB = {
  table: {
    'signalr-actions': [
      EnReportNotification.COMPLETED,
      EnReportNotification.FAILED,
    ],
    columns: [
      new TableColumn({
        columnDef: 'method',
        header: 'Method',
        locator: 'method',
        cell: (p: IPayout) => {
          return p.method === EnPayoutMethod.Bank ? 'account_balance' : 'credit_card';
        },
        width: '100px',
        filter: true,
        filterOption: new TableFilterOption('method', {
          controlType: 'select',
          options: [
            new SelectOption(EnPayoutMethod[1], EnPayoutMethod.Card),
            new SelectOption(EnPayoutMethod[2], EnPayoutMethod.Bank),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'id',
        header: 'Payout ID',
        locator: 'payout-id',
        cell: (p: IPayout) => {
          return p.id;
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('id', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'orderId',
        header: 'Order ID',
        locator: 'order-id',
        cell: (p: IPayout) => {
          return p.orderId;
        },
        filter: true,
        filterOption: new TableFilterOption('orderId', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',
        locator: 'status',
        cell: (p: IPayout) => {
          return EnPayoutStatus[p.status];
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption(EnPayoutStatus[1], EnPayoutStatus.Processing),
            new SelectOption(EnPayoutStatus[2], EnPayoutStatus.Executing),
            new SelectOption(EnPayoutStatus[3], EnPayoutStatus.Done),
            new SelectOption(EnPayoutStatus[4], EnPayoutStatus.Failed),
            new SelectOption(EnPayoutStatus[5], EnPayoutStatus.Rejected),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'rejectReason',
        header: 'Reject Reason',
        locator: 'reject-reason',
        cell: (p: IPayout) => EnPayoutRejectReason[p.rejectReason],
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('rejectReason', {
          controlType: 'select',
          options: [
            new SelectOption(
              EnPayoutRejectReason[0],
              EnPayoutRejectReason['Unknown reject reason'],
            ),
            new SelectOption(
              EnPayoutRejectReason[1],
              EnPayoutRejectReason['Card payouts not supported yet'],
            ),
            new SelectOption(EnPayoutRejectReason[2], EnPayoutRejectReason['Not enough balance']),
            new SelectOption(EnPayoutRejectReason[3], EnPayoutRejectReason['Rejected by bank']),
            new SelectOption(
              EnPayoutRejectReason[4],
              EnPayoutRejectReason['Merchant is not in the list'],
            ),
            new SelectOption(
              EnPayoutRejectReason[5],
              EnPayoutRejectReason['Not supported currency'],
            ),
            new SelectOption(EnPayoutRejectReason[6], EnPayoutRejectReason['Invalid iban']),
            new SelectOption(
              EnPayoutRejectReason[7],
              EnPayoutRejectReason['Unable to determine country'],
            ),
            new SelectOption(
              EnPayoutRejectReason[8],
              EnPayoutRejectReason['Country is not supported by channel'],
            ),
            new SelectOption(
              EnPayoutRejectReason[9],
              EnPayoutRejectReason['No suitable channel found'],
            ),
            new SelectOption(
              EnPayoutRejectReason[10],
              EnPayoutRejectReason['Forbidden remitter bank'],
            ),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'beneficiaryRef',
        header: 'Reference',
        locator: 'reference',
        cell: (p: IPayout) => {
          return p.beneficiaryRef;
        },
        copy: true,
        filter: true,
        filterOption: new TableFilterOption('beneficiaryRef', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'fee',
        header: 'Fee',
        locator: 'fee',
        cell: (p: IPayout) => {
          return p.fee;
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('fee', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'amount',
        header: 'Amount',
        locator: 'amount',
        cell: (p: IPayout) => {
          return formatNumber(p.amount, 'en', '1.1-2');
        },
        width: '115px',
        merge: true,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('amount', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'currency',
        header: 'Ccy',
        locator: 'ccy',
        cell: (p: IPayout) => {
          return p.currency;
        },
        width: '115px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('currency', {
          controlType: 'select',
          options: Object.keys(EnCurrency).map(
            (currency: TCurrency) => new SelectOption(currency, EnCurrency[currency]),
          ),
        }),
      }),
      new TableColumn({
        columnDef: 'createdAt',
        header: 'Created Date',
        locator: 'created-date',
        cell: (p: IPayout) => {
          return formatDate(new Date(p.createdAt), 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC');
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('createdDate', {
          controlType: 'date-range',
        }),
      }),
      new TableColumn({
        columnDef: 'executedAt',
        header: 'Execution Date',
        locator: 'execution-date',
        cell: (p: IPayout) => {
          return p.executedAt
            ? formatDate(new Date(p.executedAt), 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC')
            : '-';
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('executedDate', {
          controlType: 'date-range',
          setCustomDateKey: true,
        }),
      }),
      new TableColumn({
        columnDef: 'iban',
        header: 'IBAN',
        locator: 'iban',
        cell: (p: IPayout) => {
          return p.iban;
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('iban', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'beneficiaryName',
        header: 'Beneficiary Name',
        locator: 'beneficiary-name',
        cell: (p: IPayout) => {
          return p.beneficiaryName;
        },
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('beneficiaryName', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
    ],
  },
} as const;
