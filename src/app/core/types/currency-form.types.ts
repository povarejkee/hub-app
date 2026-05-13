import { ListOption } from '@core/classes/ListOption';
import { TFormInputValidator } from '@core/modules/form/db/form.db';
import { TMask } from '@core/modules/form/types/form.types';
import { TCurrency } from '@store/types/store.types';
import { MaskitoOptions } from '@maskito/core';

export type TCurrencyC2BForm = {
  [currency in TCurrency]: ListOption<null, ICurrencyC2BFormControl, string>[];
};

export interface ICurrencyC2BFormControl {
  asyncControls: string[];
  asyncValidation: boolean;
  label: string;
  required: boolean;
  hideLoader?: boolean;
  hintMessages?: string[];
  maskType?: TMask;
  maskitoOptions?: MaskitoOptions;
  placeholder?: string;
  validators?: TFormInputValidator[];
}
