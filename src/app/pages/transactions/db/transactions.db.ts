import { formatDate } from '@angular/common';
import { EnApp } from '@core/enums/app.enum';
import { EnCurrency } from '@core/enums/currency.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { prefix } from '@noda-lib/utils/handlers';
import {
  EnTransactionDeclineReason,
  EnTransactionStatusChanges,
} from '@page/transactions/enums/transactions.enums';
import { EnPayoutMethod } from '@store/modules/payouts/enums/payouts.store.enums';
import { EnReportNotification } from '@store/modules/reports/enums/reports.enums';
import {
  EnTransactionsRefundStatus,
  EnTransactionsStatus,
  EnTransactionType,
} from '@store/modules/transactions/enums/transactions.enum';
import { ITransaction } from '@store/modules/transactions/interfaces/ITransaction';
import { IPaymentInfoResponse } from '@store/modules/transactions/interfaces/ITransactionDetails';
import { ITransactionRefund } from '@store/modules/transactions/interfaces/ITransactionRefund';
import { TCurrency } from '@store/types/store.types';

import { getTotalRefundsAmount } from '../handlers/transactions.handlers';

export const TransactionsDB = {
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
        cell: (t: ITransaction) => {
          return t.method === EnPayoutMethod.Bank ? 'account_balance' : 'credit_card';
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
        columnDef: 'orderId',
        header: 'Order ID',
        locator: 'order-id',
        cell: (t: ITransaction) => t.orderId,
        width: '115px',
        sort: true,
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
        cell: (t: ITransaction) => t.status,
        width: '115px',
        filter: true,
        filterOption: new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption(EnTransactionsStatus[2], EnTransactionsStatus.Processing),
            new SelectOption(EnTransactionsStatus[3], EnTransactionsStatus.Failed),
            new SelectOption(
              EnTransactionsStatus[4],
              EnTransactionsStatus['Awaiting confirmation'],
            ),
            new SelectOption(EnTransactionsStatus[5], EnTransactionsStatus.Done),
            new SelectOption(EnTransactionsRefundStatus[6], EnTransactionsRefundStatus.Sent),
          ],
        }),
        hint:
          '<ul class="list">' +
          '<li>Sent — payment was created.</li>' +
          '<li>Processing — waiting for the customer to choose their bank and make the payment.</li>' +
          '<li>Awaiting confirmation — waiting for the customer or bank to confirm the payment.</li>' +
          '<li>Done — payment was successfully completed.</li>' +
          '<li>Failed — payment failed or was timed out.</li>' +
          '</ul>',
      }),
      new TableColumn({
        columnDef: 'declineReason',
        header: 'Decline Reason',
        locator: 'decline-reason',
        cell: (t: ITransaction) => EnTransactionDeclineReason[t.declineReason] || '-',
        width: '165px',
        filter: false,
        sort: false,
        hint:
          '<ul class="list">' +
          '<li>Blocked by risk — this payment was blocked in compliance with our risk policy.</li>' +
          '<li>Form expired — the customer has not attempted to pay in over two hours, so this payment form has expired.</li>' +
          '<li>Initiation failed — there was an error transferring payment data to the bank, so the payment request was cancelled.</li>' +
          '<li>Initiation rejected — the bank declined the payment request.</li>' +
          '<li>Initiation abandoned — the customer has not initiated the payment in over 30 minutes, so it has expired.</li>' +
          '<li>Form abandoned — the customer has not confirmed the payment in over 30 minutes, so it has expired.</li>' +
          '<li>Payment rejected — the bank declined the payment.</li>' +
          '<li>Payment expired — the bank has not confirmed the payment in over nine days, so it has expired.</li>' +
          '</ul>',
      }),
      new TableColumn({
        columnDef: 'website',
        header: 'Website',
        locator: 'website',
        cell: (t: ITransaction) => t.url,
        width: '150px',
        sort: false,
        filter: true,
        filterOption: new TableFilterOption('website', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'type',
        header: 'Type',
        locator: 'type',
        cell: (t: ITransaction) => EnTransactionType[t.type],
        width: '100px',
        filter: true,
        active: true,
        filterOption: new TableFilterOption('type', {
          controlType: 'select',
          options: [
            new SelectOption(EnTransactionType[1], EnTransactionType.Purchase),
            new SelectOption(EnTransactionType[2], EnTransactionType.Refund),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'isQrCodePayment',
        header: 'QR payment',
        locator: 'isQrCodePayment',
        cell: (t: ITransaction) => {
          return t.isQrCodePayment ? 'Yes' : 'No';
        },
        sort: false,
        filter: true,
        filterOption: new TableFilterOption('isQrCodePayment', {
          controlType: 'select',
          options: [
            new SelectOption('Yes', true),
            new SelectOption('No', false),
          ],
        }),
        width: '105px',
      }),
      new TableColumn({
        columnDef: 'bank',
        header: 'Bank',
        locator: 'bank',
        cell: (t: ITransaction) => t.bank,
        width: '150px',
        sort: false,
        filter: true,
        filterOption: new TableFilterOption('bank', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'referenceId',
        header: 'Bank Reference',
        locator: 'bank-reference',
        cell: (t: ITransaction) => t.referenceId,
        width: '200px',
        copy: true,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('referenceId', {
          controlType: 'input-text',
        }),
      }),
      new TableColumn({
        columnDef: 'cardNumberLast4',
        header: 'Card number',
        locator: 'cardNumberLast4',
        cell: (t: ITransaction) => (t.cardNumberLast4 ? `**** ${t.cardNumberLast4}` : '-'),
        width: '105px',
        filter: true,
        filterOption: new TableFilterOption('cardNumberLast4', {
          controlType: 'input-text',
          maskType: 'card-number-last-4',
          shouldEmitCallback: (value: string): boolean => {
            const isValidFilterLength: boolean = !value || value.length === 4;

            return isValidFilterLength;
          },
        }),
      }),
      new TableColumn({
        columnDef: 'amount',
        header: 'Amount',
        locator: 'amount',
        cell: (t: ITransaction) => t.amount,
        width: '115px',
        sort: true,
        merge: true,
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
        cell: (t: ITransaction) => t.currency,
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
        columnDef: 'createdDate',
        header: 'Created Date',
        locator: 'created-date',
        cell: (t: ITransaction) =>
          formatDate(t.createdDate, 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
        width: '160px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('createdDate', {
          controlType: 'date-range',
          setCustomDateKey: true,
        }),
        hint: 'The date when the payment was initiated.',
      }),
      new TableColumn({
        columnDef: 'finalisedDate',
        header: 'Finalised Date',
        locator: 'finalised-date',
        cell: (t: ITransaction) => {
          return t.finalisedDate
            ? formatDate(t.finalisedDate, 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC')
            : null;
        },
        width: '160px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('finalisedDate', {
          controlType: 'date-range',
          setCustomDateKey: true,
        }),
        hint: 'The date when the payment was fully processed. This is the date that is used for payment settlement.',
      }),
      new TableColumn({
        columnDef: 'settled',
        header: 'Settled',
        locator: 'settled',
        cell: (t: ITransaction) => {
          return t.settled ? 'Yes' : 'No';
        },
        sort: false,
        filter: true,
        filterOption: new TableFilterOption('settled', {
          controlType: 'select',
          options: [
            new SelectOption('Yes', true),
            new SelectOption('No', false),
          ],
        }),
        width: '105px',
      }),
      new TableColumn({
        columnDef: 'settlementDate',
        header: 'Settlement Date',
        locator: 'settlement-date',
        cell: (t: ITransaction) => {
          return t.settlementDate
            ? formatDate(t.settlementDate, 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC')
            : null;
        },
        width: '160px',
        active: false,
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('settlementDate', {
          controlType: 'date-range',
          setCustomDateKey: true,
        }),
      }),
      new TableColumn({
        columnDef: 'remitterIban',
        header: 'Remitter IBAN',
        locator: 'remitter-iban',
        cell: (t: ITransaction) => t.remitterIban,
        width: '200px',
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
        cell: (t: ITransaction) => t.remitterName || '-',
        width: '150px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('remitterName', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'settlementAmount',
        header: 'Settlement Amount',
        locator: 'settlement-amount',
        cell: (t: ITransaction) => t.settlementAmount?.toFixed(2) || '-',
        width: '150px',
        sort: false,
        filter: false,
      }),
      new TableColumn({
        columnDef: 'customerId',
        header: 'Customer ID',
        locator: 'customer-id',
        cell: (t: ITransaction) => t.customerId,
        width: '150px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('customerId', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'customerEmail',
        header: 'Customer Email',
        locator: 'customer-email',
        cell: (t: ITransaction) => t.email,
        width: '150px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('customerEmail', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'userAgent',
        header: 'Browser',
        locator: 'browser',
        cell: (t: ITransaction) => t.userAgent,
        width: '150px',
        active: false,
        filter: true,
        filterOption: new TableFilterOption('userAgent', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'id',
        header: 'Transaction ID',
        locator: 'transaction-id',
        cell: (t: ITransaction) => t.id,
        width: '200px',
        sort: true,
        active: false,
        filter: true,
        filterOption: new TableFilterOption('id', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'bankTransactionId',
        header: 'Bank Transaction ID',
        locator: 'bank-transaction-id',
        cell: (t: ITransaction) => t.bankTransactionId,
        width: '200px',
        sort: false,
        active: false,
        filter: true,
        filterOption: new TableFilterOption('bankTransactionId', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      // new TableColumn({
      //   columnDef: 'country',
      //   header: 'Ctry',
      //   cell: (t: ITransaction) => t.country,
      //   width: '100px',
      //   active: true,
      //   sort: true,
      //   filter: true,
      //   filterOption: new TableFilterOption('country', {
      //     controlType: 'select',
      //     options: [],
      //   }),
      // }),
    ],
    details: {
      // eslint-disable-next-line @typescript-eslint/no-extra-parens
      valueParsers: new Map<string, (v: any) => string>([
        [
          'createdDate',
          (date: Date) => formatDate(date, 'dd-MM-y HH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
        ],
        [
          'finalisedDate',
          (date: Date) => formatDate(date, 'dd-MM-y HH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
        ],
        [
          'transactionType',
          (transactionType: number) => EnTransactionType[transactionType],
        ],
        [
          'cardNumberLast4',
          (number: string) => number ? `**** ${number}` : '-',
        ],
      ]),
      titles: new Map([
        ['paymentInfo', 'PAYMENT INFO'],
        ['customerInfo', 'CUSTOMER INFO'],
        ['merchantInfo', 'MERCHANT INFO'],
      ]),
      hints: new Map([
        [
          'amount',
          ({ amount, settlementAmount, feeAmount }: IPaymentInfoResponse): string => {
            const isFeeCalculated: boolean = Boolean(feeAmount && settlementAmount);
            const calculatedAmount: string = isFeeCalculated
              ? `Settlement Amount + Fee = Amount\n${settlementAmount.toFixed(
                  2,
                )} + ${feeAmount.toFixed(2)} = ${amount.toFixed(2)}`
              : '';

            return calculatedAmount;
          },
        ],
        [
          'finalisedDate',
          ({ settlementDate }: IPaymentInfoResponse): string => {
            return settlementDate ? '' : 'Transaction is not settled';
          },
        ],
      ]),
      labels: {
        paymentInfo: new Map([
          ['orderId', 'Order ID'],
          ['status', 'Status'],
          ['transactionType', 'Type'],
          ['amount', 'Amount'],
          ['bank', 'Bank'],
          ['currency', 'Ccy'],
          ['createdDate', 'Created Date'],
          ['finalisedDate', 'Finalised Date'],
          ['transactionId', 'Transaction ID'],
          ['referenceId', 'Bank Reference'],
          ['url', 'URL'],
          ['remitterName', 'Remitter Name'],
          ['remitterIban', 'Remitter IBAN'],
          ['bankTransactionId', 'Bank Transaction ID'],
          ['cardNumberLast4', 'Card number'],
        ]),
        customerInfo: new Map([
          ['email', 'Customer email'],
          ['id', 'Customer ID'],
          ['userAgent', 'User agent'],
        ]),
        merchantInfo: new Map([
          ['name', 'Merchant Name'],
          ['id', 'Merchant ID'],
        ]),
      },
    },
  },
  refunds: {
    table: {
      columns: [
        new TableColumn({
          columnDef: 'status',
          header: 'Status',
          width: '125px',
          cell: (r: ITransactionRefund) => EnTransactionsRefundStatus[r.status],
          footer: () => 'Total Refund',
        }),
        new TableColumn({
          columnDef: 'amount',
          header: 'Amount',
          width: '100px',
          cell: (r: ITransactionRefund) => prefix(r.amount, '-'),
          footer: (rows: IPaginationData<ITransactionRefund>) => {
            const total: number = getTotalRefundsAmount(rows.items);
            const tag: string = total ? '-' : '';

            return prefix(total, tag);
          },
        }),
        new TableColumn({
          columnDef: 'referenceId',
          header: 'Bank Reference',
          cell: (r: ITransactionRefund) => r.referenceId,
          copy: true,
        }),
        new TableColumn({
          columnDef: 'date',
          header: 'Date',
          width: '115px',
          cell: (r: ITransactionRefund) =>
            formatDate(r.date, 'dd-MM-yyyy HH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
        }),
        new TableColumn({
          width: '260px',
          columnDef: 'comment',
          header: 'Comment',
          cell: (r: ITransactionRefund) => r.refundReason,
        }),
      ],
      'filter-options': [
        new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption(EnTransactionsRefundStatus[1], EnTransactionsStatus.Processing),
            new SelectOption(EnTransactionsStatus[2], EnTransactionsStatus.Failed),
            new SelectOption(EnTransactionsStatus[3], EnTransactionsStatus.Done),
          ],
        }),
        new TableFilterOption('amount', {
          controlType: 'input-text',
          type: 'text',
          mask: '0*.00',
          allowNegativeNumbers: true,
        }),
        new TableFilterOption('referenceId', {
          controlType: 'input-text',
          type: 'text',
        }),
        new TableFilterOption('date', {
          controlType: 'date-range',
        }),
        new TableFilterOption('comment', {
          controlType: 'input-text',
          type: 'text',
        }),
      ],
    },
    form: {
      defaultErrorMessage: 'Invalid refund',
    },
  },
  hints: {
    'generate-report':
      '⚠️ Your report will be limited to 100,000 transactions. Any data exceeding this limit will not be included in the final file. Please, check your filters.',
  },
} as const;

export const transactionsChangesStatusMap: Map<string, string> = new Map<string, string>(
  Object.entries(EnTransactionStatusChanges),
);
