import { formatDate } from '@angular/common';
import { ListOption } from '@core/classes/ListOption';
import { EnApp } from '@core/enums/app.enum';
import { EnCurrency } from '@core/enums/currency.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import {
  EnRefillsAndNettingsStatus,
  EnRefillsAndNettingsType,
} from '@store/modules/settlement/enums/settlement.enums';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { TCurrency } from '@store/types/store.types';
import { SharedDB } from 'src/app/shared/db/shared.db';

export const SettlementRefillsAndNettingsDb = {
  table: {
    columns: [
      new TableColumn({
        columnDef: 'type',
        header: 'Type',
        cell: (r: IRefillsAndNettings) => r.type,
        width: '90px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('type', {
          controlType: 'select',
          options: [
            new SelectOption(EnRefillsAndNettingsType[0], EnRefillsAndNettingsType.Refill),
            new SelectOption(EnRefillsAndNettingsType[1], EnRefillsAndNettingsType.Netting),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'merchantName',
        header: 'Merchant',
        cell: (r: IRefillsAndNettings) => r.merchantName,
        width: '200px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('merchantName', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'merchantId',
        header: 'Merchant ID',
        cell: (r: IRefillsAndNettings) => `...${r.merchantId.split('-').at(-1)}`,
        width: '120px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('merchantId', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'amount',
        header: 'Amt',
        cell: (r: IRefillsAndNettings) => r.amount,
        width: '75px',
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
        cell: (r: IRefillsAndNettings) => r.currency,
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
        columnDef: 'channel',
        header: 'Channel',
        cell: (r: IRefillsAndNettings) => r.channel,
        width: '200px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('channel', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'iban',
        header: 'IBAN',
        cell: (r: IRefillsAndNettings) => r.iban,
        width: '200px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('iban', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'senderName',
        header: 'Sender Name',
        cell: (r: IRefillsAndNettings) => r.senderName,
        width: '150px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('senderName', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',
        cell: (r: IRefillsAndNettings) => EnRefillsAndNettingsStatus[r.status],
        width: '115px',
        filter: true,
        filterOption: new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption(EnRefillsAndNettingsStatus[0], EnRefillsAndNettingsStatus.Received),
            new SelectOption(EnRefillsAndNettingsStatus[1], EnRefillsAndNettingsStatus.Rejected),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'date',
        header: 'Date',
        cell: (r: IRefillsAndNettings) =>
          formatDate(r.date, 'dd-MM-yyyy', EnApp.DATE_LOCALE, 'UTC'),
        width: '155px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('date', {
          controlType: 'date-range',
        }),
      }),
      new TableColumn({
        columnDef: 'bankReference',
        header: 'Bank Reference',
        cell: (r: IRefillsAndNettings) => r.bankReference,
        width: '193px',
        sort: true,
        filter: true,
        copy: true,
        filterOption: new TableFilterOption('bankReference', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
      new TableColumn({
        columnDef: 'id',
        header: 'Refill/Nett. ID',
        cell: (r: IRefillsAndNettings) => r.id,
        width: '125px',
        sort: true,
        filter: true,
        filterOption: new TableFilterOption('id', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),

      // TODO: подумать в сторону стандартизации, тк это уже второй кейс с таким костылём:
      // TODO: есть идея сделать таблице пропсу enableRowActions, чтобы тут вообще не заниматься такой хуйней.
      // и работать непосредственно внутри таблицы с этой колонкой
      new TableColumn({
        columnDef: 'actions',
        header: 'Actions',
        width: '89px',
        filter: true, // костыль для вырававнивания тайтла в th
        filterOption: new TableFilterOption('actions', {
          controlType: 'input-text',
          type: 'text',
        }),
      }),
    ],
    filter(columns: TableColumn[], isSale: boolean): TableColumn[] {
      return columns.filter(column => column.columnDef !== 'actions' || !isSale);
    },
  },
  form: {
    refillCurrencyOptions: Object.keys(EnCurrency).map(
      (currency: TCurrency) => new SelectOption(currency, EnCurrency[currency]),
    ),
    statusOptions: [
      new SelectOption(EnRefillsAndNettingsStatus[0], EnRefillsAndNettingsStatus.Received),
      new SelectOption(EnRefillsAndNettingsStatus[1], EnRefillsAndNettingsStatus.Rejected),
    ],
    defaultValues: {
      status: EnRefillsAndNettingsStatus.Received,
      currency: 'EUR',
    },
    'currency-forms-options': {
      EUR: [
        new ListOption({
          label: 'Sender IBAN',
          required: true,
          hideLoader: true,
          ...SharedDB.ibanInputRules,
        }).setID('iban'),
      ],
      GBP: [
        new ListOption({
          label: 'Sort Code',
          required: true,
          asyncValidation: true,
          asyncControls: ['sortCode', 'sortCodeOrRoutingNumber'],
          maskType: 'sort-code',
          validators: ['sort-code'],
          hideLoader: true,
        }).setID('sortCode'),
        new ListOption({
          label: 'Account Number',
          required: true,
          asyncValidation: true,
          asyncControls: ['routingNumber', 'sortCodeOrRoutingNumber'],
          maskType: 'routing-number',
          validators: ['routing-number'],
          hideLoader: true,
        }).setID('routingNumber'),
      ],
      CAD: [
        new ListOption({
          label: 'Beneficiary Name',
          required: true,
          asyncValidation: true,
          asyncControls: ['beneficiaryName'],
          hideLoader: true,
        }).setID('beneficiaryName'),
        new ListOption({
          label: 'Bank Institution Number',
          required: true,
          asyncValidation: true,
          asyncControls: ['bankInstitutionNumber'],
          maskType: 'bank-institution-number',
          validators: ['bank-institution-number'],
          hideLoader: true,
        }).setID('bankInstitutionNumber'),
        new ListOption({
          label: 'Transit Number',
          required: true,
          asyncValidation: true,
          asyncControls: ['transitNumber'],
          maskType: 'transit-number',
          validators: ['transit-number'],
          hideLoader: true,
        }).setID('transitNumber'),
        new ListOption({
          label: 'Account Number',
          required: true,
          asyncValidation: true,
          asyncControls: ['accountNumber'],
          maskType: 'account-number',
          validators: ['CAD-account-number'],
          hideLoader: true,
        }).setID('cadAccountNumber'),
      ],
      BRL: [
        new ListOption({
          label: 'Account Name',
          required: true,
          asyncValidation: true,
          asyncControls: ['accountName'],
          hideLoader: true,
        }).setID('accountName'),
        new ListOption({
          label: 'Account Number',
          required: true,
          asyncValidation: true,
          asyncControls: ['accountNumber'],
          maskType: 'account-number',
          validators: ['BRL-account-number'],
          hideLoader: true,
        }).setID('brlAccountNumber'),
        new ListOption({
          label: 'Tax ID/CPF or Business Tax ID/CNPJ',
          required: true,
          asyncValidation: true,
          asyncControls: ['taxId'],
          maskType: 'tax-id',
          validators: ['tax-id'],
          hideLoader: true,
        }).setID('taxId'),
      ],
      RON: [
        new ListOption({
          label: 'Sender IBAN',
          required: true,
          hideLoader: true,
          ...SharedDB.ibanInputRules,
        }).setID('iban'),
      ],
      BGN: [
        new ListOption({
          label: 'Sender IBAN',
          required: true,
          hideLoader: true,
          ...SharedDB.ibanInputRules,
        }).setID('iban'),
      ],
    },
  },
};
