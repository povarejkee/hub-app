import { formatDate } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  UntypedFormGroup,
} from '@angular/forms';
import { IResponseArrayError } from '@core/api/interfaces/IResponseArrayError';
import { IResponseError } from '@core/api/interfaces/IResponseError';
import { EnApp } from '@core/enums/app.enum';
import {
  assign,
  excludeObjValues,
  isEmptyObject,
  isEqual,
  isInstance,
  isJSType,
  isValidDate,
  replace,
} from '@noda-lib/utils/handlers';
import { ISimple } from '@noda-lib/utils/interfaces';
import { TuiDay } from '@taiga-ui/cdk';

import { RangeValue } from '../classes/RangeValue';
import { SelectOption } from '../classes/SelectOption';
import { GeneralErrorMessagesDB } from '../db/general-error-messages.db';
import { IValidationLength } from '../interfaces/IValidationLength';
import { DateRange, TFormErrorEntry, TRange, TRangeDate, TValidKey } from '../types/form.types';

export function completeFormCtrlErrors(
  errors: ISimple<any>,
  fieldName: string,
  errorsModule: ISimple<string>,
): string[] {
  if (!errors) return null;

  const errorsDB: ISimple<string> = assign(GeneralErrorMessagesDB, errorsModule);

  return Object.entries(errors).reduce(
    (accum: string[], [errorKey, errorValue]: TFormErrorEntry) => {
      const errorWithTags: string = errorsDB[errorKey] || `Incorrect input`;
      const errorTags: string[] = Object.assign({ fieldName }, errorValue);
      const completedErrorMsg: string = Object.entries(errorTags).reduce(
        (errorMsg, [tag, value]) => {
          errorMsg = replace(errorMsg, `{{${tag}}}`, value);

          return errorMsg;
        },
        errorWithTags,
      );

      accum.push(completedErrorMsg);

      return accum;
    },
    [],
  );
}

export function getRange<M extends IValidationLength, L extends TRange, K extends keyof M[L]>(
  validationMap: M,
  ctrlName: K,
  rangeType: L,
): number {
  const lengthMap: IValidationLength[L] = validationMap[rangeType];

  return lengthMap[ctrlName];
}

export function isDisabledForm(form: UntypedFormGroup, ...flags: boolean[]): boolean {
  const { invalid, pristine } = form;

  return invalid || pristine || flags.includes(true);
}

export function makePureFilter<T extends object>(
  filter: T,
  ...values: any[]
): Partial<T> | T | null {
  values = values.length ? values : [null, ''];
  const pureFilter: Partial<T> | T = excludeObjValues(filter, values);

  return isEmptyObject(pureFilter) ? null : pureFilter;
}

export function isEmptyFilter(form: UntypedFormGroup) {
  return Boolean(makePureFilter(form.value));
}

export function transfromToSelectOptions<T extends object>(
  options: T[],
  bindTitle: keyof T,
  bindValue: keyof T,
): SelectOption[] {
  return options.map((opt: T) => {
    const title = opt[bindTitle] as unknown as string;
    const value = opt[bindValue] as any;

    return new SelectOption(title, value);
  });
}

export function createRange<T extends Date | string = string>(range: TRangeDate<T>): TRangeDate<T> {
  const { dateFrom = null, dateTo = null } = range;

  return new RangeValue(dateFrom, dateTo);
}

export function dateStartReset<T extends Date | string = any>(
  date: T,
  position: DateRange,
  toJSON: boolean = true,
) {
  if (!date || !isValidDate(date)) return null;

  const resetDate = new Date(date);

  const startTime = [
    0,
    0,
    0,
    0,
  ] as const;
  const endTime = [
    23,
    59,
    59,
    59,
  ];

  const time = (isEqual(position, 'dateFrom') ? startTime : endTime) as typeof startTime;

  resetDate.setHours(...time);

  if (toJSON) return formatDate(resetDate, 'yyyy-MM-ddTHH:mm:ss', EnApp.DATE_LOCALE) as any;

  return resetDate as any;
}

export function transformToStrError(error: IResponseError): string {
  const { propertyName, errorMessage } = error;
  const prop: string = propertyName ? `Property "${propertyName}" invalid` : '';
  const msg: string = errorMessage || '';

  return `${prop}. ${msg}`;
}

export function getErrorMessages(err: HttpErrorResponse): string[] {
  if (isInstance(err.error, Array)) {
    return err.error.map(transformToStrError);
  }

  return [err.message];
}

export function getControlErrorMessages(
  { error: errors }: HttpErrorResponse,
  formControlName: string[] | string,
): string[] {
  if (!Array.isArray(errors)) return [];

  const pickedErrors: string[] = errors
    .filter((e: IResponseError) => {
      if (Array.isArray(formControlName)) {
        return formControlName.includes(e.propertyName);
      }

      return formControlName === e.propertyName;
    })
    .map((e: IResponseError) => e.errorMessage);

  return pickedErrors;
}

export function getControlErrorMessagesFromArray(
  { error: errors }: HttpErrorResponse,
  formControlName: string,
  arrayName: string,
  idx: number,
): IResponseArrayError[] {
  if (!Array.isArray(errors)) return [];
  const arrayErrorRegex = new RegExp(/^[a-z]+\[\d+\]\.[a-z0-9]+$/i);

  return errors
    .filter((e: IResponseError) => arrayErrorRegex.test(e.propertyName))
    .map((e: IResponseError) => {
      const { propertyName: errorName, errorMessage } = e;
      const [
        ,
        array,
        index,
        propertyName,
      ] = errorName.match(/([a-z]+)\[(\d+)\]\.{1}([a-z0-9]+)/i);
      const error: IResponseArrayError = {
        propertyName,
        errorMessage,
        index: +index,
        arrayName: array,
      };

      return error;
    })
    .filter((e: IResponseArrayError) => {
      const conditionPairs = [
        [e.arrayName.toLocaleLowerCase(), arrayName.toLocaleLowerCase()],
        [e.index, idx],
        [
          e.propertyName.toLocaleLowerCase(),
          formControlName.toLocaleLowerCase(),
        ],
      ];
      const isEqualAllPairs: boolean = conditionPairs.every(([errorValue, paramsValue]) =>
        isEqual(errorValue, paramsValue),
      );

      return isEqualAllPairs;
    });
}

export function getResponseErrorMessages({ error: errors }: HttpErrorResponse): string[] {
  return Object.values(errors).reduce((accum: string[], error: IResponseError) => {
    if (error.errorMessage) {
      accum = accum.concat(error.errorMessage);
    }

    return accum;
  }, []) as string[];
}

export function resetControls(form: UntypedFormGroup, controls: string[]): void {
  controls.forEach(c => form.get(c)?.reset());
}

export function updateValueAndValidity(form: UntypedFormGroup, controls: string[]): void {
  controls.forEach(c => form.get(c)?.updateValueAndValidity());
}

export function clearValidators(form: UntypedFormGroup, controls: string[]): void {
  controls.forEach(c => {
    form.get(c)?.clearValidators();
    form.get(c)?.updateValueAndValidity();
  });
}

// * forms values decorators

export function decorateFormValueToDateFormat<V extends object = any>(
  formValue: V,
  format: string,
  controlsNames: Array<keyof V>,
): void {
  controlsNames.forEach((controlName: keyof V) => {
    const dateValue: any = formValue[controlName];
    const isCanChange: boolean = isValidDate(dateValue);

    if (isCanChange) {
      formValue[controlName] = formatDate(
        dateValue,
        format,
        EnApp.DATE_LOCALE,
      ) as unknown as V[keyof V];
    }
  });
}

export function decorateFormValueReplaceValues<V extends object = any>(
  formValue: V,
  controlsNames: Array<keyof V>,
  fromValue: any,
  toValue: any,
): void {
  controlsNames.forEach((c: keyof V) => {
    const controlValue: V[keyof V] = formValue[c];
    const isCanChange: boolean = c in formValue && isEqual(controlValue, fromValue);

    if (isCanChange) {
      formValue[c] = toValue;
    }
  });
}

export function convertDateToTuiFormat(controlValue: string): TuiDay {
  return controlValue ? TuiDay.jsonParse(controlValue) : null;
}

export function collectErrorKeys(control: AbstractControl): string[] {
  const result: Set<string> = new Set<string>();

  const collect = (ctrl: AbstractControl): void => {
    if (ctrl.errors) {
      for (const err in ctrl.errors) {
        result.add(err);
      }
    }

    if (ctrl instanceof FormGroup || ctrl instanceof FormArray) {
      Object.values(ctrl.controls).forEach(collect);
    }
  };

  collect(control);

  return [...result];
}

export function convertToFormData<T>(data: T): FormData {
  const formData: FormData = new FormData();

  function processField(key: keyof T, value: T[keyof T]): void {
    switch (true) {
      case value instanceof File:
        formData.append(String(key), value);
        break;
      case Array.isArray(value):
        value.forEach(item => processField(key, item));
        break;
      case value && typeof value === 'object':
        Object.entries(value).forEach(([subKey, subValue]) => {
          processField(`${String(key)}.${subKey}` as keyof T, subValue);
        });
        break;
      default:
        formData.append(String(key), String(value ?? ''));
        break;
    }
  }

  Object.entries(data).forEach(([key, value]) => {
    processField(key as keyof T, value);
  });

  return formData;
}

export function getFieldValue<T>(data: T, fieldName: keyof T): T[keyof T] | null {
  if (data instanceof FormData) {
    return data.get(String(fieldName)) as T[keyof T] | null;
  }

  return data[fieldName] ?? null;
}

export function updateValueAndValidityByKeys(form: FormGroup, keys: string[]): void {
  keys.forEach((key: string): void => {
    form.get(key)?.updateValueAndValidity();
  });
}

export function toFormControl(control: AbstractControl): FormControl {
  return control as FormControl;
}

export function convertToSelectOptions<T extends Record<string, any> | string>(
  items: T[],
  labelKey?: TValidKey<T>,
  valueKey?: TValidKey<T>,
): SelectOption[] {
  return items?.map(item => {
    if (isJSType(item, 'string')) {
      return new SelectOption(item, item);
    } else {
      return new SelectOption(String(item[labelKey]), item[valueKey]);
    }
  });
}
