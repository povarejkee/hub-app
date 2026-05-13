import { IOption } from '@core/interfaces/IOption';
import { MaskitoOptions } from '@maskito/core/src/lib/types';

import { ContactsDB } from '../db';
import { IContactsFormData } from '../interfaces';

export type TContactsControl = IOption<
  [],
  {
    controlName: keyof IContactsFormData;
    icon: TIcon;
    label: string;
    placeholder: string;
    required: boolean;
    type: string;
    inputType?: 'autocomplete' | 'icon';
    maskitoOptions?: MaskitoOptions;
  }
>;

export type TIcon = 'email' | 'telegram';

export type TContactsAsyncValidationProperties = typeof ContactsDB.form.asyncValidationProperties;
