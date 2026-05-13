import { TemplateRef, WritableSignal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { FormValueMessage } from '@noda-lib/assets/form';
import { Moment } from 'moment';
import { Observable } from 'rxjs';

//  * Validations

export type TValueChecker<T> = (value: T) => boolean;
export type TRange = 'max' | 'min';
export type TRangeDate<T extends Date | Moment | string = Date> = Partial<Record<DateRange, T>>;

export type DateRange = 'dateFrom' | 'dateTo';
// *Form Controls

export type TFormControl =
  | 'date-range'
  | 'date-time-picker'
  | 'date'
  | 'input-autocomplete'
  | 'input-number'
  | 'input-text'
  | 'radio'
  | 'select';
export type TControlMode = 'table' | 'theme';
export type TControlStatus = 'DISABLED' | 'INVALID' | 'PENDING' | 'VALID';
export type TextControl = 'input' | 'textarea';
export type TInput = 'file' | 'number' | 'password' | 'tel' | 'text';
export type TInputText = Extract<TInput, 'password' | 'text'>;
export type TAffix = 'prefix' | 'suffix';
export type TContolAffix = TAffixTag | TAffixTemplate;
export type TAffixTemplate = TemplateRef<any>;
export type TPengingTemplate = TemplateRef<any> | string;
export type TAffixTag = 'email' | 'hide' | 'reset' | 'search';
export type TAllowStatus = 'disabled' | 'enabled';
export type TimeValue = 'hours' | 'minutes';
export type TFormState = 'edited' | 'readonly';
export type TFormMode = 'create' | 'edit';
export type TMask =
  | 'account-number'
  | 'bank-institution-number'
  | 'card-number-last-4'
  | 'default'
  | 'lowercase'
  | 'number'
  | 'phone'
  | 'routing-number'
  | 'sort-code'
  | 'string'
  | 'swift'
  | 'tax-id'
  | 'tax'
  | 'transit-number'
  | 'uppercase';

export type TNumberMask = 'default' | 'negative';
export type TAutocomplete = 'async' | 'country' | 'default';
export type TInputSelectOptions = any[];
export type TControlOption<T = unknown> = {
  id: number;
  label: string;
  value: T;
};

//  ! Errors types

export type TFormErrorEntry = [string, any];
export type TControlErrorModule =
  | 'form-radio'
  | 'reconciliation-merchant-id'
  | 'reconciliation-noda-id'
  | 'settlement-refill-netting-merchant'
  | 'threshold-control';

export type TErrorStrategy = 'default' | 'pristine';

// * FormValidator Types

export type TAsyncDebounceParams<T> = [(v: any) => Observable<T>, (v: T) => ValidationErrors];

export type TAsyncErrors<T extends readonly string[]> = {
  [K in T[number]]: WritableSignal<FormValueMessage[]>;
};

// Input types

export type TTextfieldSize = 'l' | 'm' | 's';

export type TForm<T extends object> = {
  [K in keyof T]: T[K] extends object ? FormGroup<TForm<T[K]>> : FormControl<T[K] | null>;
};

export type TInputField = HTMLInputElement | HTMLTextAreaElement;

export type TCheckboxGroupOption = {
  controlName: string;
  label: string;
};
export type TCheckboxGroupValue = Record<string, boolean>;
export type TCheckboxGroupTemplates = Record<string, TemplateRef<any>>;

type TFlatFormKeys<T, Prefix extends string = ''> = {
  [K in string & keyof T]: T[K] extends AbstractControl
    ? `${Prefix}${K}`
    : T[K] extends object
      ? `${Prefix}${K}.${TFlatFormKeys<T[K]>}` | `${Prefix}${K}`
      : `${Prefix}${K}`;
}[string & keyof T];

export type TValidationDependency<T = any> = {
  dependentControls: Partial<Record<TFlatFormKeys<T>, ValidatorFn[]>>;
  triggerControl: TFlatFormKeys<T>;
  condition?: (value: unknown) => boolean;
};

export type TValidKey<T> = T extends string ? never : keyof T;
