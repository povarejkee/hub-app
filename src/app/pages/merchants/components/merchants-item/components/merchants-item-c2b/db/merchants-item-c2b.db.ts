import { ListOption } from '@core/classes/ListOption';
import { RadioOption } from '@core/modules/form/classes/RadioOption';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { isNodaBankAccount } from '@page/account/components/account-c2b/shared/handlers/c2b.shared.handlers';
import { IAccountBankSettingsState } from '@store/modules/account/interfaces/IAccountBankSettings';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { TMerchantsItemC2BNotification } from '../types/merchants-item-c2b.types';

export const MerchantsItemC2BDB = {
  form: {
    'type-radio-options': [
      new RadioOption('No', false),
      new RadioOption('Yes', true),
    ],
  },
  settlements: {
    'accept-radio-options': [
      new RadioOption('Noda', 'noda'),
      new RadioOption('Merchant', 'merchant'),
    ],
    'alert-messages': {
      'use-noda': 'Request to Merchant to provide settlement account settings has been sent!',
      edit: 'Account settings have been sent to merchant side!',
    },
  },
  notifications: {
    'help-no-set': {
      date: null,
      title: 'Merchant asked to help with C2B account and waits for your decision',
      description:
        'Please start procedure—either open a bank account for merchant OR consider NODA will get payments on its account and then transfer money to merchant account.',
    } as TMerchantsItemC2BNotification,
    'change-request': {
      date: null,
      title: 'Merchant asked to help with C2B account and waits for your decision',
      description:
        'Please talk to merchant and get to know what kind of changes need to be made. Then click on the button below and Edit Settings.',
    } as TMerchantsItemC2BNotification,
  },
  settings: {
    'shared-parsers': {
      accepted: ({ value }: IAccountBankSettingsState): ListOption =>
        new ListOption({
          title: 'C2B payments are being accepted by:',
          value: isNodaBankAccount(value) ? 'NODA' : 'Merchant',
        }).setID('accepted'),
    },
  },
  'currency-forms-options': {
    EUR: [
      new ListOption({
        label: 'Beneficiary Name',
        required: true,
        asyncValidation: true,
        asyncControls: ['beneficiaryName'],
        hideLoader: true,
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'IBAN',
        required: true,
        hideLoader: true,
        ...SharedDB.ibanInputRules,
      }).setID('iban'),
    ],
    GBP: [
      new ListOption({
        label: 'Beneficiary Name',
        required: true,
        asyncValidation: true,
        asyncControls: ['beneficiaryName'],
        hideLoader: true,
      }).setID('beneficiaryName'),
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
      }).setID('accountNumber'),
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
      }).setID('accountNumber'),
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
        label: 'Beneficiary Name',
        required: true,
        asyncValidation: true,
        asyncControls: ['beneficiaryName'],
        hideLoader: true,
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'IBAN',
        required: true,
        hideLoader: true,
        ...SharedDB.ibanInputRules,
      }).setID('iban'),
    ],
    BGN: [
      new ListOption({
        label: 'Beneficiary Name',
        required: true,
        asyncValidation: true,
        asyncControls: ['beneficiaryName'],
        hideLoader: true,
      }).setID('beneficiaryName'),
      new ListOption({
        label: 'IBAN',
        required: true,
        hideLoader: true,
        ...SharedDB.ibanInputRules,
      }).setID('iban'),
    ],
  },
  bankStatement: {
    status: {
      options: [
        new SelectOption(EnDocumentsStatus[1], EnDocumentsStatus.Requested),
        new SelectOption(EnDocumentsStatus[2], EnDocumentsStatus['In review']),
        new SelectOption(EnDocumentsStatus[3], EnDocumentsStatus.Done),
        new SelectOption(EnDocumentsStatus[4], EnDocumentsStatus.Rejected),
      ],
    },
  },
} as const;
