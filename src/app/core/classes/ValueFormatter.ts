import { maskitoParseNumber } from '@maskito/kit';

export class ValueFormatter {
  public static iban(value: string): string | null {
    return value ? value.replace(/ /g, '') : null;
  }

  public static phoneNumber(value: string): string {
    return value.replace(/-/g, '');
  }

  public static telegram(value: string, type: 'add' | 'remove'): string {
    if (!value) {
      return null;
    }

    const phoneNumberRegex: RegExp = new RegExp(/^[+0-9]+$/);
    const isPhoneNumber: boolean = phoneNumberRegex.test(value);

    if (type === 'add') {
      return isPhoneNumber ? value : `@${value}`;
    }

    return isPhoneNumber ? value : value.replace('@', '');
  }

  public static parseNumber(value: string): number {
    if (!value) {
      return null;
    }

    return maskitoParseNumber(value);
  }
}
