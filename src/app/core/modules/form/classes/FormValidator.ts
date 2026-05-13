import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { isNotNullish, isNullish } from '@noda-lib/utils/handlers';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { BehaviorSubject, Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, switchMap, take } from 'rxjs/operators';

import { TGeneralErrorMessagesDB } from '../db/general-error-messages.db';
import { TAsyncDebounceParams } from '../types/form.types';

export class FormValidator {
  public static excludeSpaces(ctrl: AbstractControl): ValidationErrors {
    const { value }: AbstractControl = ctrl;

    return isNotNullish(value) && !~String(value).search(' ') ? null : { excludeSpaces: true };
  }

  public static asyncDebounce<T>(
    [request$, errorChecker]: TAsyncDebounceParams<T>,
    ms: number = 400,
  ): AsyncValidatorFn {
    const sub$: BehaviorSubject<any> = new BehaviorSubject(null);
    const errorCheckSub$: Observable<ValidationErrors> = sub$.pipe(
      distinctUntilChanged(),
      debounceTime(ms),
      switchMap(request$),
      map(errorChecker),
      take(1),
    );

    return (ctrl: AbstractControl): Observable<ValidationErrors> | Promise<ValidationErrors> => {
      sub$.next(ctrl.value);

      return errorCheckSub$;
    };
  }

  /**
   *
   * @param regex - the parameter must be created via the new RegExp constructor
   *
   * @param errorKey - @\core\modules\form\db\general-error-messages.db.ts
   */
  public static pattern(
    regex: RegExp,
    errorKey: TGeneralErrorMessagesDB & `${string}Pattern`,
    optional: boolean = false,
  ): ValidatorFn {
    return (control: AbstractControl): ValidationErrors => {
      const { value }: AbstractControl = control;
      const isOptional: boolean = optional && (isNullish(value) || value === '');

      if (isOptional) return null;

      const error: ValidationErrors = regex.test(value) ? null : { [errorKey]: true };

      return error;
    };
  }

  public static multipleEmailsValidator(): ValidatorFn {
    const emailRegex: RegExp = NSFormPattern.get('email');
    const forbiddenSymbolsRegex: RegExp = new RegExp('[,;]');

    return (control: AbstractControl): ValidationErrors | null => {
      const value: string = (control.value ?? '').trim();

      if (isNullish(value)) {
        return null;
      }

      const emails: string[] = value.split(/\s+/).filter(Boolean);

      if (forbiddenSymbolsRegex.test(value)) {
        return { emailsPattern: true };
      }

      if (emails.length === 1 && !emailRegex.test(emails[0])) {
        return { emailPattern: true };
      }

      if (emails.length > 1 && emails.some((e: string): boolean => !emailRegex.test(e))) {
        return { multiEmailPattern: true };
      }

      const uniqueEmails: Set<string> = new Set(emails.map((e: string): string => e.toLowerCase()));

      if (uniqueEmails.size !== emails.length) {
        return { duplicateMultiEmails: true };
      }

      return null;
    };
  }

  public static isValidPhoneNumber(): ValidatorFn {
    return ({ value }: AbstractControl): ValidationErrors | null => {
      if (!value) {
        return null;
      }

      return isValidPhoneNumber(value) ? null : { phoneInvalid: true };
    };
  }

  public static numberRange(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const raw: string = String(control.value || '').replace(/\s/g, '');
      const actual: number = Number(raw);

      switch (true) {
        case !raw.length:
          return null;

        case isNaN(actual):
          return { invalid: true };

        case actual < min:
          return { min: { min, actual } };

        case actual > max:
          return { max: { max, actual } };

        default:
          return null;
      }
    };
  }

  public static minNotLessThanMaxValidator(
    minControlName: string,
    maxControlName: string,
  ): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const minValue: string = group.get(minControlName)?.value;
      const maxValue: string = group.get(maxControlName)?.value;

      const minNumber: number = Number(String(minValue ?? '').replace(/\s/g, ''));
      const maxNumber: number = Number(String(maxValue ?? '').replace(/\s/g, ''));

      if (minValue && maxValue && minNumber >= maxNumber) {
        return { minNotLessThanMax: true };
      }

      return null;
    };
  }
}
