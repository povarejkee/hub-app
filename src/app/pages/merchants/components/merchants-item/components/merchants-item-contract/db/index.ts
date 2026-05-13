import { formatDate } from '@angular/common';
import { ListOption } from '@core/classes/ListOption';
import { EnApp } from '@core/enums/app.enum';
import { EnCurrency, EnCurrencyFull, EnCurrencySymbol } from '@core/enums/currency.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import {
  EnDays,
  EnFrequencies,
  EnMerchantAcquiringLocations,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/enums/card-payins-contract.enums';
import { TMerchantsItemContractBankAccountForm } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract.types';
import {
  TCardTypes,
  ThresholdErrorType,
  ThresholdRange,
} from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-payins.types';
import { EnSettlementFrequency } from '@store/modules/contract/enums/contract.enums';
import { TCurrency, TFullCurrencyList } from '@store/types/store.types';

import { IContractHistoryItem } from '../interfaces/IContractHistoryItem';

export const MerchantsItemContractDb = {
  payins: {
    frequencies: [
      new SelectOption(EnSettlementFrequency[0], EnSettlementFrequency.Daily),
      new SelectOption(EnSettlementFrequency[1], EnSettlementFrequency.Weekly),
      new SelectOption(EnSettlementFrequency[2], EnSettlementFrequency.Monthly),
    ],
  },
  currencies: Object.keys(EnCurrency).map(
    (currency: TCurrency) =>
      new SelectOption(
        `${EnCurrency[currency]} — ${
          EnCurrencySymbol[currency] || EnCurrency[currency].toLocaleLowerCase()
        }`,
        EnCurrency[currency],
      ),
  ),
  fullCurrenciesList: Object.keys(EnCurrencyFull).map(
    (currencyKey: TFullCurrencyList) =>
      new SelectOption(`${EnCurrencyFull[currencyKey]}`, currencyKey),
  ),
  history: {
    table: {
      columns: [
        new TableColumn({
          columnDef: 'createdAt',
          header: 'Date',
          width: '115px',
          sort: true,
          cell: ({ createdAt }: IContractHistoryItem): string =>
            formatDate(createdAt, 'yyyy-MM-ddTHH:mm:ss', EnApp.DATE_LOCALE, 'UTC'),
        }),
        new TableColumn({
          columnDef: 'manager',
          header: 'Manager',
          width: '157px',
          cell: ({ manager }: IContractHistoryItem): string => manager,
        }),
        new TableColumn({
          columnDef: 'comment',
          header: 'Comment',
          width: '523px',
          cell: ({ comment }: IContractHistoryItem): string => comment,
        }),
      ],
    },
  },
  'bank-account-fields': {
    EUR: [
      new ListOption({
        label: 'Beneficiary Name',
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'IBAN',
      }).setID('iban'),
    ],
    GBP: [
      new ListOption({
        label: 'Beneficiary Name',
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'Sort Code',
        maskType: 'sort-code',
      }).setID('sortCode'),
      new ListOption({
        label: 'Account Number',
      }).setID('routingNumber'),
    ],
    CAD: [
      new ListOption({
        label: 'Beneficiary Name',
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'Bank Institution Number',
      }).setID('bankInstitutionNumber'),
      new ListOption({
        label: 'Transit Number',
      }).setID('transitNumber'),
      new ListOption({
        label: 'Account Number',
      }).setID('accountNumber'),
    ],
    BRL: [
      new ListOption({
        label: 'Account Name',
      }).setID('accountName'),
      new ListOption({
        label: 'Account Number',
      }).setID('accountNumber'),
      new ListOption({
        label: 'Tax ID/CPF or Business Tax ID/CNPJ',
      }).setID('taxId'),
    ],
    RON: [
      new ListOption({
        label: 'Beneficiary Name',
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'IBAN',
      }).setID('iban'),
    ],
    BGN: [
      new ListOption({
        label: 'Beneficiary Name',
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'IBAN',
      }).setID('iban'),
    ],
  } as TMerchantsItemContractBankAccountForm,
  options: [
    new ListOption({ title: 'General merchant data', url: 'general' }),
    new ListOption({ title: 'Card payins', url: 'card-payins' }),
  ],
  payinsContract: {
    asyncValidationProperties: [
      'contractNumber',
      'startDate',
      'merchantAcquiringLocation',
      'billingEmailAddresses',
      'frequency',
      'settlementDays',
      'settlementDelayDays',
      'settlementPercentageFee',
      'settlementFixedFee',
      'minimalSettlementAmount',
      'comment',
      'decline',
      'refund',
      'chargeback',
      'prearbitration',
      'arbitration',
      'setup',
      'monthlyMaintenance',
      'rollingReservePercentage',
      'rollingReservePeriod',
    ],
    selectOptions: {
      merchantAcquiringLocation: [
        new SelectOption('Europe (European Union)', EnMerchantAcquiringLocations.EU),
        new SelectOption('United Kingdom (Great Britain)', EnMerchantAcquiringLocations.GB),
        new SelectOption('Other regions', EnMerchantAcquiringLocations.Other),
      ],
      frequencies: [
        new SelectOption('Daily', EnFrequencies.Daily),
        new SelectOption('Weekly', EnFrequencies.Weekly),
      ],
      days: [
        new SelectOption('Monday', EnDays.Monday),
        new SelectOption('Tuesday', EnDays.Tuesday),
        new SelectOption('Wednesday', EnDays.Wednesday),
        new SelectOption('Thursday', EnDays.Thursday),
        new SelectOption('Friday', EnDays.Friday),
      ],
    },
    schemeGroups: [
      {
        control: 'localFee',
        title: 'Local',
        description: "Transaction fees for settlements within the merchant's region",
      },
      {
        control: 'globalFee',
        title: 'Global',
        description: "Transaction fees for settlements outside of merchant's region",
      },
    ],
    cardChips: [
      {
        option: 'MasterCard',
        icon: 'https://cdn.noda.live/storage/shared/icons/mastercard-logo.svg',
      },
      {
        option: 'Visa',
        icon: 'https://cdn.noda.live/storage/shared/icons/visa-logo.svg',
      },
      {
        option: 'Other',
      },
    ],
    removeThresholdConfirmOptions: {
      subtitle: '',
      closable: true,
      buttons: {
        primary: ['Remove', 'delete'],
        secondary: ['Cancel'],
      },
      size: 'l',
    },
    thresholdValidationErrors: {
      comparingError: (
        errorType: ThresholdErrorType,
        cardType: TCardTypes,
        aThreshold: ThresholdRange,
        bThreshold: ThresholdRange,
      ): string =>
        `${errorType} found for card type ${cardType} between thresholds ${aThreshold.lowerThreshold}-${aThreshold.upperThreshold} and ${bThreshold.lowerThreshold}-${bThreshold.upperThreshold}`,
      internalError: (cardTypesWithErrors: TCardTypes[]): string =>
        `You’ve assigned “${cardTypesWithErrors.join('", "')}” to multiple schemes in the same threshold range. A card type can only be used once per range.`,
    },
    settlementDelayDaysHint:
      'Number of days to wait before settling transactions.\nFor example, with a delay of 2 days, Monday’s transactions will be paid out on Thursday.',
  },
  settlementCurrencyContent: {
    settlementSectionDescription: {
      default:
        'This is the currency the merchant will receive in their bank account. You can change it in the General merchant data tab.',
      additional:
        'This is the currency the merchant wants to receive to their bank account in addition to their default settlement currency.',
    },
    processingSectionDescription: {
      default:
        'Set a custom conversion margin rate for a certain currency. The default conversion margin rate is 0.',
      additional:
        'All processing currencies you choose for this settlement currency will be automatically converted to it. All other currencies will be converted to the default settlement currency.',
    },
  },
} as const;
