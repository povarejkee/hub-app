import { formatDate } from '@angular/common';
import { EnApp } from '@core/enums/app.enum';
import { EnCurrency } from '@core/enums/currency.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import {
  EnReconciliationOperationClass,
  EnReconciliationStatus,
} from '@store/modules/reconciliation/enums/reconciliation.enums';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';
import { TCurrency } from '@store/types/store.types';

import { TReconciliationOperationClassValue } from '../types/reconciliation.types';

export const ReconciliationDB = {
  table: {
    columns: [
      new TableColumn({
        columnDef: 'bankTransactionId',
        header: 'Bank ID',
        locator: 'bank-id',
        cell: (r: IReconciliation) => r.bankTransactionId,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('bankTransactionId', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'dateTime',
        header: 'Date',
        locator: 'date',
        cell: (r: IReconciliation) =>
          formatDate(r.dateTime, 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
        width: '155px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('dateTime', {
          controlType: 'date-range',
        }),
      }),
      new TableColumn({
        columnDef: 'amount',
        header: 'Amount',
        locator: 'amount',
        cell: (r: IReconciliation) => r.amount,
        width: '115px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('amount', {
          controlType: 'input-number',
          maskType: 'negative',
          float: 2,
        }),
      }),
      new TableColumn({
        columnDef: 'currency',
        header: 'Ccy',
        locator: 'ccy',
        cell: (r: IReconciliation) => r.currency,
        width: '100px',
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
        columnDef: 'remitterIban',
        header: 'Remitter IBAN',
        locator: 'remitter-iban',
        cell: (r: IReconciliation) => r.remitterIban,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('remitterIban', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'remitterName',
        header: 'Remitter Name',
        locator: 'remitter-name',
        cell: (r: IReconciliation) => r.remitterName,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('remitterName', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'reference',
        header: 'Bank Reference',
        locator: 'bank-reference',
        cell: (r: IReconciliation) => r.reference,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('reference', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'bankTransactionType',
        header: 'Bank Type',
        locator: 'bank-type',
        cell: (r: IReconciliation) => r.bankTransactionType,
        width: '130px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('bankTransactionType', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'bankTransactionStatus',
        header: 'Bank Status',
        locator: 'bank-status',
        cell: (r: IReconciliation) => r.bankTransactionStatus,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('bankTransactionStatus', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'period',
        header: 'Period',
        locator: 'period',
        cell: (r: IReconciliation) => r.period,
        width: '115px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('period', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',
        locator: 'status',
        cell: (r: IReconciliation) => EnReconciliationStatus[r.status],
        width: '130px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption(EnReconciliationStatus[1], EnReconciliationStatus.Unreconciled),
            new SelectOption(EnReconciliationStatus[2], EnReconciliationStatus.Unallocated),
            new SelectOption(EnReconciliationStatus[3], EnReconciliationStatus.Allocated),
            new SelectOption(EnReconciliationStatus[4], EnReconciliationStatus.Reconciled),
            new SelectOption(EnReconciliationStatus[0], EnReconciliationStatus.Imported),
          ],
        }),
      }),
    ],
    modal: {
      mainForm: {
        // todo подумать, как обойти, не меняя правило в линтере:
        // eslint-disable-next-line @typescript-eslint/no-extra-parens, @/no-extra-parens
        valueParsers: new Map<string, (v: any) => string>([
          [
            'dateTime',
            (date: Date) => formatDate(date, 'dd-MM-y HH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
          ],
        ]),
        labels: new Map([
          ['amount', 'Amount'],
          ['bankTransactionId', 'Bank ID'],
          ['bankTransactionStatus', 'Bank Status'],
          ['currency', 'Ccy'],
          ['reference', 'Bank Reference'],
          ['feeAmount', 'Comission'],
          ['dateTime', 'Date'],
          ['merchantId', 'Merchant ID'],
          ['remitterIban', 'Remitter IBAN'],
        ]),
      },
      dataToMatchForm: {
        statusOptions: [
          new SelectOption(EnReconciliationStatus[1], EnReconciliationStatus.Unreconciled),
          new SelectOption(EnReconciliationStatus[2], EnReconciliationStatus.Unallocated),
          new SelectOption(EnReconciliationStatus[3], EnReconciliationStatus.Allocated),
        ],
        reconciledStatusExceptionOptions: [
          new SelectOption(EnReconciliationStatus[4], EnReconciliationStatus.Reconciled),
          new SelectOption(EnReconciliationStatus[0], EnReconciliationStatus.Imported),
          new SelectOption(EnReconciliationStatus[3], EnReconciliationStatus.Allocated),
        ],
        operationClassOptions: Object.keys(EnReconciliationOperationClass).map(
          (key: TReconciliationOperationClassValue) =>
            new SelectOption(EnReconciliationOperationClass[key], key),
        ),
        idControlIds: [
          'merchantId',
          'nodaTransactionId',
        ],
      },
    },
  },
} as const;
