import { ListOption } from '@core/classes/ListOption';
import { RadioOption } from '@core/modules/form/classes/RadioOption';
import { toTag } from '@noda-lib/utils/handlers';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { EnC2BVariant } from '../enums/account-c2b.enums';
import { AccountC2BNotification } from '../models/AccountC2BNotification.model';

export const AccountC2BDB = {
  start: {
    'radio-options': [
      new RadioOption(
        'I <b>don’t have</b> an account to accept C2B payments',
        EnC2BVariant.NOT_HAVE,
        {
          actionText: 'Request C2B account',
          actionLocator: 'request-c2b',
          locator: 'request-c2b',
          contentDescription:
            'Noda can organize C2B payments for you in the best possible way! Click the button below to submit your request.',
        },
      ),
      new RadioOption('I <b>already have</b> an account for C2B payments', EnC2BVariant.HAVE, {
        actionText: 'Go to settings',
        actionLocator: 'go-to-settings',
        contentDescription:
          'Please enter your bank account settings. Click the button below to continue.',
        locator: 'go-to-settings',
      }),
    ],
  },
  notification: {
    'custom-status-icons': {
      default: 'watch_later',
    },
    'items-map': {
      waiting: new AccountC2BNotification(
        'default',
        `Your request has been submitted and put in work on: <b>${toTag(
          'date',
        )}</b>.<br/>It may take some time but don’t worry—we will inform you when it is ready by email.`,
      ),
      accepted: new AccountC2BNotification(
        'success',
        'Your request for C2B payments has been accepted!',
      ),
    },
  },
  'currency-forms': {
    'currency-excluded-fields': ['beneficiaryName', 'accountName'],
    options: {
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
  },
} as const;
