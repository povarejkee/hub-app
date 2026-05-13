import { FormControl } from '@angular/forms';
import { ListOption } from '@core/classes/ListOption';
import { ICurrencyC2BFormControl } from '@core/types/currency-form.types';
import {
  IGeneralMerchantData,
  IPayinsContractData,
  IPayoutsContractData,
} from '@store/modules/contract/interfaces/IContract';
import { TCurrency } from '@store/types/store.types';

export type TMainContractFormValue = {
  generalMerchantData: IGeneralMerchantData;
  payinsContractData: IPayinsContractData & {
    billingEmailAddresses: string;
  };
  payoutsContractData: IPayoutsContractData & {
    billingEmailAddresses: string;
  };
};

export type TMerchantsItemContractPrimaryCurrencyForm = {
  primaryCurrency: FormControl<TCurrency>;
};

export type TMerchantsItemContractBankAccountForm = {
  [currency in TCurrency]: ListOption<null, TMerchantsItemContractBankAccountFormControl, string>[];
};

export type TMerchantsItemContractBankAccountFormControl = Pick<
  ICurrencyC2BFormControl,
  'label' | 'maskType'
>;
