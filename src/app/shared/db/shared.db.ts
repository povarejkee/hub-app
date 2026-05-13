import { ValueFormatter } from '@core/classes/ValueFormatter';
import { EnBusinessType } from '@core/enums/business.enums';
import { EnCurrency } from '@core/enums/currency.enum';
import { calculateMask } from '@core/handlers/mask.handlers';
import { getErrorMessageFromDB } from '@core/managers/helpers/get-error-message.helper';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { TMaskitoNumberMaskOptions, TMaskitoPreprocValue } from '@core/types/maskito.types';
import { ElementState, MaskitoMaskExpression, MaskitoOptions } from '@maskito/core/src/lib/types';
import { FormValidator } from '@noda-lib/assets/form';
import { EnIndustryType } from '@store/modules/account/enums/account.enums';
import { TCurrency } from '@store/types/store.types';

export const SharedDB = {
  'select-options': {
    currency: Object.keys(EnCurrency).map(
      (currency: TCurrency) => new SelectOption(currency, EnCurrency[currency]),
    ),
  },
  industryTypes: [
    new SelectOption('Adult', EnIndustryType.Adult),
    new SelectOption('CBD', EnIndustryType.CBD),
    new SelectOption('Cryptocurrency', EnIndustryType.Cryptocurrency),
    new SelectOption('Dating Services', EnIndustryType.DatingServices),
    new SelectOption('Demo', EnIndustryType.Demo),
    new SelectOption('Digital Goods & Services', EnIndustryType.DigitalGoodsAndServices),
    new SelectOption('Financial Institutions', EnIndustryType.FinancialInstitutions),
    new SelectOption('Financial Services', EnIndustryType.FinancialServices),
    new SelectOption('iGaming', EnIndustryType.IGaming),
    new SelectOption('Investments', EnIndustryType.Investments),
    new SelectOption('Marketplace', EnIndustryType.Marketplace),
    new SelectOption('Online Gaming', EnIndustryType.OnlineGaming),
    new SelectOption('Physical Products', EnIndustryType.PhysicalProducts),
    new SelectOption('Services', EnIndustryType.Services),
    new SelectOption('Skins & Loot Boxes', EnIndustryType.SkinsAndLootBoxes),
    new SelectOption('Travel', EnIndustryType.Travel),
    new SelectOption('Other', EnIndustryType.Other),
  ],
  businessTypes: [
    new SelectOption('Ltd', EnBusinessType.Ltd),
    new SelectOption('LLC', EnBusinessType.LLC),
    new SelectOption('PLC', EnBusinessType.PLC),
    new SelectOption('Sole proprietor/trader', EnBusinessType.Sole),
    new SelectOption(
      'Partnership (General, Limited, Limited Liability)',
      EnBusinessType.Partnership,
    ),
    new SelectOption('Registered charity or Foundation', EnBusinessType.CharityOrFoundation),
    new SelectOption('Non profit organization', EnBusinessType.NonProfitOrganization),
    new SelectOption('Trust', EnBusinessType.Trust),
    new SelectOption('Other', EnBusinessType.Other),
  ],
  ibanInputRules: {
    asyncValidation: true,
    asyncControls: ['iban'],
    validators: [
      'iban-pattern',
      'iban-letters',
      'iban-numbers',
      'iban-length',
    ],
    hintMessages: [
      'Use only Latin letters and numbers',
      'The IBAN field must be no longer than 34 characters',
    ],
    maskitoOptions: {
      mask: ({ value }: ElementState): MaskitoMaskExpression => {
        const trimmedValueLength: number = ValueFormatter.iban(value)?.length;

        if (!trimmedValueLength) {
          return [/\S/];
        }

        const symbolsMask: RegExp[] = Array(trimmedValueLength).fill(/\S/);

        return symbolsMask.flatMap(
          (char: RegExp, index: number): MaskitoMaskExpression =>
            index > 0 && index % 4 === 0 ? [' ', char] : char,
        );
      },
      preprocessors: [
        ({ data, elementState }: TMaskitoPreprocValue): TMaskitoPreprocValue => {
          const { value, selection }: ElementState = elementState;

          return {
            elementState: {
              selection,
              value: value.toUpperCase(),
            },
            data: data.toUpperCase(),
          };
        },
      ],
    },
    placeholder: 'XX00 0000 0000 0000 0000 00',
  },
  nsnInputRules: {
    maskitoOptions: {
      mask: ({ value }: ElementState): MaskitoMaskExpression => {
        const trimmedValueLength: number = value.replace(/\D/g, '').length;

        if (!trimmedValueLength) {
          return [/\d/];
        }

        const numbersMask: RegExp[] = Array(trimmedValueLength).fill(/\d/);

        return numbersMask.flatMap(
          (char: RegExp, index: number): MaskitoMaskExpression =>
            index === 3 || (index > 3 && (index - 3) % 2 === 0) ? ['-', char] : char,
        );
      },
    },
    validators: [
      FormValidator.pattern({
        pattern: NSFormPattern.get('nsn-min-length'),
        message: getErrorMessageFromDB('nsnMinLengthPattern'),
        optional: true,
      }),
      FormValidator.pattern({
        pattern: NSFormPattern.get('nsn-max-length'),
        message: getErrorMessageFromDB('nsnMaxLengthPattern'),
        optional: true,
      }),
    ],
  },
  callingCodesMaskitoOptions: {
    mask: /^[A-Za-z0-9+]*$/,
  },
  telegramInputRules: {
    validators: [
      FormValidator.pattern({
        pattern: NSFormPattern.get('telegram-length'),
        message: getErrorMessageFromDB('telegramLengthPattern'),
        optional: true,
      }),
      FormValidator.pattern({
        pattern: NSFormPattern.get('telegram'),
        message: getErrorMessageFromDB('telegramPattern'),
      }),
    ], // Нельзя менять порядок, будет возвращать неправильную ошибку
  },
  industryTypeRules: {
    maskitoOptions: { mask: /^[A-Za-z ]+$/ },
  },
  maskitoNumberMaskGenerator: ({
    max,
    min,
    decimalSeparator = ' ',
    maximumFractionDigits = 2,
    prefix,
  }: TMaskitoNumberMaskOptions): MaskitoOptions => {
    return calculateMask({
      maximumFractionDigits,
      decimalSeparator,
      min,
      max,
      prefix,
    });
  },
} as const;

export type TMaskitoNumberMaskGenerator = typeof SharedDB.maskitoNumberMaskGenerator;
