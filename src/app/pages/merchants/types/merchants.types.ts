import { EnCurrency } from '@core/enums/currency.enum';
import { IOption } from '@core/interfaces/IOption';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TFormControl, TInput } from '@core/modules/form/types/form.types';
import { ServiceAction } from '@noda-lib/utils/managers';

// merchants-table-component
export type MerchantTableActionSort = 'sort_asc' | 'sort_desc' | 'unsort';
export type MerchantTableActionType = MerchantTableActionSort | 'filter' | 'hide' | 'show_columns';

export type MerchantHeaderOption = IOption<['title'], { type: MerchantTableActionType }>;

export type MerchantActions = ServiceAction<'add-merchant'>;

export type MerchantFilterOption = {
  id: string;
  params: {
    // all
    controlType: TFormControl;
    // input-text
    type?: Extract<TInput, 'number' | 'text'>;
    mask?: string;
    // select
    options?: SelectOption[];
  };
};

export type MerchantDetails = {
  valueParsers: Map<string, (v: any) => string>;
  titles: Map<string, string>;
  labels: Map<string, string>;
};

// merchants-table-component

export type TResellerMerchant = {
  currencies: EnCurrency[];
  id: string;
  name: string;
};
