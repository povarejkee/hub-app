import { ListOption } from '@core/classes/ListOption';
import { EnCurrency } from '@core/enums/currency.enum';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TStatus } from '@core/types/state.types';
import { condition } from '@noda-lib/utils/handlers';
import {
  IAccountBank,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { TCurrency } from '@store/types/store.types';

import { TC2BCurrencyFormOption } from '../components/c2b-currency-forms/types/c2b-currency-forms.types';
import { isNodaBankAccount } from '../handlers/c2b.shared.handlers';
import { TC2BSettingsOption } from '../types/c2b.shared.types';
import { SharedDB } from 'src/app/shared/db/shared.db';

export const C2BSharedDB = {
  'currency-forms': {
    currencies: Object.keys(EnCurrency).map(
      (currency: TCurrency) => new SelectOption(currency, currency),
    ),
    options: {
      EUR: new ListOption({
        title: 'EUR Account',
        controls: [
          new ListOption({
            label: 'Beneficiary Name',
            required: true,
            mode: 'default',
            asyncValidation: true,
            asyncControls: ['beneficiaryName'],
          }).setID('beneficiaryName'),
          new ListOption({
            label: 'IBAN',
            required: true,
            mode: 'verifiable',
            ...SharedDB.ibanInputRules,
          }).setID('iban'),
        ],
        approveCheckboxTitle: "I'm aware and take the risk to proceed",
        messages: null,
      }).setID('EUR') as TC2BCurrencyFormOption,
      GBP: new ListOption({
        title: 'GBP Account',
        controls: [
          new ListOption({
            label: 'Beneficiary Name',
            required: true,
            mode: 'default',
            asyncValidation: true,
            asyncControls: ['beneficiaryName'],
          }).setID('beneficiaryName'),
          new ListOption({
            label: 'Sort Code',
            required: true,
            maskType: 'sort-code',
            mode: 'verifiable',
            asyncValidation: true,
            asyncControls: ['sortCode', 'sortCodeOrRoutingNumber'],
            validators: ['sort-code'],
          }).setID('sortCode'),
          new ListOption({
            label: 'Account Number',
            required: true,
            maskType: 'routing-number',
            mode: 'verifiable',
            asyncValidation: true,
            asyncControls: ['routingNumber', 'sortCodeOrRoutingNumber'],
            validators: ['routing-number'],
          }).setID('routingNumber'),
        ],
        approveCheckboxTitle: null,
        messages: null,
      }).setID('GBP') as TC2BCurrencyFormOption,
      CAD: new ListOption({
        title: 'CAD Account',
        controls: [
          new ListOption({
            label: 'Beneficiary Name',
            required: true,
            mode: 'default',
            asyncValidation: true,
            asyncControls: ['beneficiaryName'],
          }).setID('beneficiaryName'),
          new ListOption({
            label: 'Bank Institution Number',
            required: true,
            mode: 'verifiable',
            asyncValidation: true,
            asyncControls: ['bankInstitutionNumber'],
            maskType: 'bank-institution-number',
            validators: ['bank-institution-number'],
          }).setID('bankInstitutionNumber'),
          new ListOption({
            label: 'Transit Number',
            mode: 'verifiable',
            required: true,
            asyncValidation: true,
            asyncControls: ['transitNumber'],
            maskType: 'transit-number',
            validators: ['transit-number'],
          }).setID('transitNumber'),
          new ListOption({
            label: 'Account Number',
            mode: 'verifiable',
            required: true,
            asyncValidation: true,
            asyncControls: ['accountNumber'],
            maskType: 'account-number',
            validators: ['CAD-account-number'],
          }).setID('accountNumber'),
        ],
        approveCheckboxTitle: null,
        messages: null,
      }).setID('CAD') as TC2BCurrencyFormOption,
      BRL: new ListOption({
        title: 'BRL Account',
        controls: [
          new ListOption({
            label: 'Account Name',
            required: true,
            mode: 'default',
            asyncValidation: true,
            asyncControls: ['accountName'],
            validators: ['account-name'],
          }).setID('accountName'),
          new ListOption({
            label: 'Account Number',
            required: true,
            mode: 'verifiable',
            asyncValidation: true,
            asyncControls: ['accountNumber'],
            maskType: 'account-number',
            validators: ['BRL-account-number'],
          }).setID('accountNumber'),
          new ListOption({
            label: 'Tax ID/CPF or Business Tax ID/CNPJ',
            required: true,
            mode: 'verifiable',
            asyncValidation: true,
            asyncControls: ['taxId'],
            maskType: 'tax-id',
            validators: ['tax-id'],
          }).setID('taxId'),
        ],
        approveCheckboxTitle: null,
        messages: null,
      }).setID('BRL') as TC2BCurrencyFormOption,
      RON: new ListOption({
        title: 'RON Account',
        controls: [
          new ListOption({
            label: 'Beneficiary Name',
            required: true,
            mode: 'default',
            asyncValidation: true,
            asyncControls: ['beneficiaryName'],
          }).setID('beneficiaryName'),
          new ListOption({
            label: 'IBAN',
            required: true,
            mode: 'verifiable',
            ...SharedDB.ibanInputRules,
          }).setID('iban'),
        ],
        approveCheckboxTitle: null,
        messages: null,
      }).setID('RON') as TC2BCurrencyFormOption,
      BGN: new ListOption({
        title: 'BGN Account',
        controls: [
          new ListOption({
            label: 'Beneficiary Name',
            required: true,
            mode: 'default',
            asyncValidation: true,
            asyncControls: ['beneficiaryName'],
          }).setID('beneficiaryName'),
          new ListOption({
            label: 'IBAN',
            required: true,
            mode: 'verifiable',
            ...SharedDB.ibanInputRules,
          }).setID('iban'),
        ],
        approveCheckboxTitle: null,
        messages: null,
      }).setID('BGN') as TC2BCurrencyFormOption,
    },
  },
  settings: {
    'shared-parsers': {
      accepted: ({ value }: IAccountBankSettingsState): TC2BSettingsOption =>
        new ListOption({
          title: 'C2B payments are being accepted by:',
          value: isNodaBankAccount(value) ? 'NODA' : 'YOU',
        }).setID('accepted'),
    },
    'accepting-fields': ['accepted'],
    'currencies-parsers': {
      currency: ({ currency }: IAccountBank): TC2BSettingsOption =>
        new ListOption({ title: 'Currency:', value: currency }).setID('currency'),
      beneficiaryName: ({ beneficiaryName }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Beneficiary Name:',
          value: beneficiaryName,
          status: condition<TStatus>(Boolean(beneficiaryName), 'main', 'warning'),
        }).setID('beneficiaryName'),
      iban: ({ iban }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'IBAN:',
          value: iban,
          status: condition<TStatus>(Boolean(iban), 'main', 'warning'),
          formatType: 'iban',
        }).setID('iban'),
      sortCode: ({ sortCode }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Sort Code:',
          value: sortCode,
          status: condition<TStatus>(Boolean(sortCode), 'main', 'warning'),
        }).setID('sortCode'),
      routingNumber: ({ routingNumber }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Account Number:',
          value: routingNumber,
          status: condition<TStatus>(Boolean(routingNumber), 'main', 'warning'),
        }).setID('routingNumber'),
      bankInstitutionNumber: ({ bankInstitutionNumber }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Bank Institution Number:',
          value: bankInstitutionNumber,
          status: condition<TStatus>(Boolean(bankInstitutionNumber), 'main', 'warning'),
        }).setID('bankInstitutionNumber'),
      transitNumber: ({ transitNumber }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Transit Number:',
          value: transitNumber,
          status: condition<TStatus>(Boolean(transitNumber), 'main', 'warning'),
        }).setID('transitNumber'),
      accountNumber: ({ accountNumber }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Account Number:',
          value: accountNumber,
          status: condition<TStatus>(Boolean(accountNumber), 'main', 'warning'),
        }).setID('accountNumber'),
      taxId: ({ taxId }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Tax ID/CPF or Business Tax ID/CNPJ:',
          value: taxId,
          status: condition<TStatus>(Boolean(taxId), 'main', 'warning'),
        }).setID('taxId'),
      accountName: ({ accountName }: IAccountBank): TC2BSettingsOption =>
        new ListOption({
          title: 'Account Name:',
          value: accountName,
          status: condition<TStatus>(Boolean(accountName), 'main', 'warning'),
        }).setID('accountName'),
    },
  },
};
