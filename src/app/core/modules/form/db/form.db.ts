import { FormValidator } from '../classes/FormValidator';
import { NSFormPattern } from '../namespaces/form.namespaces';

export const FormDB = {
  dateFormats: {
    parse: {
      dateInput: 'L HH:mm',
    },
    display: {
      dateInput: 'DD-MM-yyyy',
      monthYearLabel: 'MMM yyyy',
      dateA11yLabel: 'LL',
      monthYearA11yLabel: 'MMMM yyyy',
    },
  },
  validator: {
    'BRL-account-number': FormValidator.pattern(
      NSFormPattern.get('BRL-account-number'),
      'BRLAccountNumberPattern',
    ),
    'CAD-account-number': FormValidator.pattern(
      NSFormPattern.get('CAD-account-number'),
      'CADAccountNumberPattern',
    ),
    'tax-id': FormValidator.pattern(NSFormPattern.get('tax-id'), 'taxIdPattern'),
    'bank-institution-number': FormValidator.pattern(
      NSFormPattern.get('bank-institution-number'),
      'bankInstitutionNumberPattern',
    ),
    'transit-number': FormValidator.pattern(
      NSFormPattern.get('transit-number'),
      'transitNumberPattern',
    ),
    'sort-code': FormValidator.pattern(NSFormPattern.get('sort-code'), 'sortCodePattern'),
    'routing-number': FormValidator.pattern(
      NSFormPattern.get('routing-number'),
      'routingNumberPattern',
    ),
    'iban-pattern': FormValidator.pattern(NSFormPattern.get('iban-pattern'), 'ibanPattern'),
    'iban-letters': FormValidator.pattern(NSFormPattern.get('iban-letters'), 'ibanLettersPattern'),
    'iban-numbers': FormValidator.pattern(NSFormPattern.get('iban-numbers'), 'ibanNumbersPattern'),
    'iban-length': FormValidator.pattern(NSFormPattern.get('iban-length'), 'ibanLengthPattern'),
  },
} as const;

export type TFormInputValidator = keyof typeof FormDB.validator;
