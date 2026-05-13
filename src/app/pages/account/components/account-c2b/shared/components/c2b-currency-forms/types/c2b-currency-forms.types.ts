import { ListOption } from '@core/classes/ListOption';
import { TFormInputValidator } from '@core/modules/form/db/form.db';
import { TMask } from '@core/modules/form/types/form.types';
import { MaskitoOptions } from '@maskito/core';
import { ServiceAction } from '@noda-lib/utils/managers';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { IAccountBankVerify } from '@store/modules/account/interfaces/IAccountBankVerify';
import { TCurrency } from '@store/types/store.types';
import { Observable } from 'rxjs';

import { TC2BFormControlName } from '../../../types/c2b.shared.types';

export type TC2BCurrencyFormsDataAction =
  | ServiceAction<'save', IAccountBankSettings>
  | ServiceAction<'verify', IAccountBankVerify[]>;
export type TC2BCurrencyFormsStage = 'approve' | 'save' | 'verify';
export type TC2BCurrencyFormControl = 'default' | 'verifiable';
export type TCurrencyFormsMap = Record<TCurrency, TC2BCurrencyFormOption>;
export type TCurrencyVerifyRequest = (accounts: IAccountBank[]) => Observable<IAccountBankVerify[]>;
export type TCurrencySaveRequest = (accounts: IAccountBank[]) => Observable<IAccountBankSettings>;
export type TC2BCurrencyFormOptionControl = ListOption<
  null,
  {
    asyncControls: string[];
    asyncValidation: boolean;
    label: string;
    required: boolean;
    hintMessages?: string[];
    maskType?: TMask;
    maskitoOptions?: MaskitoOptions;
    placeholder?: string;
    validators?: TFormInputValidator[];
  },
  TC2BFormControlName
>;
export type TC2BCurrencyFormOptionMessage = ListOption<['title', 'icon']>;
export type TC2BCurrencyFormOption = ListOption<
  ['title'],
  {
    controls: Array<TC2BCurrencyFormOptionControl>;
    approveCheckboxTitle: string;
    messages: Array<TC2BCurrencyFormOptionMessage>;
  },
  TCurrency
>;
