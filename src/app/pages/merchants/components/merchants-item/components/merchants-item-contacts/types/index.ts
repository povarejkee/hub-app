import { IOption } from '@core/interfaces/IOption';
import { MaskitoOptions } from '@maskito/core/src/lib/types';

import { MerchantsItemContactsDB } from '../db';
import { IMerchantsItemContactsFormData } from '../interfaces';

export type TMerchantsItemContactsControl = IOption<
  [],
  {
    controlName: keyof IMerchantsItemContactsFormData;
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

export type TMerchantsItemContactsAsyncValidationProperties =
  typeof MerchantsItemContactsDB.form.asyncValidationProperties;
