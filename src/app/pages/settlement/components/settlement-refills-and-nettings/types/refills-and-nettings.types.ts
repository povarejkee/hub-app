import { FormControl } from '@angular/forms';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TStepPayload } from '@core/types/view.types';
import { ServiceAction } from '@noda-lib/utils/managers';
import { TEnumKeys } from '@noda-lib/utils/types';
import { EnRefillsAndNettingsType } from '@store/modules/settlement/enums/settlement.enums';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';

export type TRefillsAndNettingsDataActions =
  | ServiceAction<
      'create-refills-and-nettings-item' | 'edit-refills-and-nettings-item',
      IRefillsAndNettings
    >
  | ServiceAction<'get-merchant-currencies', SelectOption[]>
  | ServiceAction<'get-settlement'>;

export type TRefillsAndNettingsViewActions = ServiceAction<
  'change-step',
  TStepPayload<TRefillsAndNettingsStep>
>;

export type TRefillsAndNettingsIcon = 'call_split' | 'read_more';

export type TRefillsAndNettingsValue = Lowercase<TEnumKeys<typeof EnRefillsAndNettingsType>>;

export type TRefillsAndNettingsFormMode = 'create' | 'edit';

export type TRefillsAndNettingsFormValues = Omit<IRefillsAndNettings, 'id' | 'type'>;

export type TRefillsAndNettingsForm = {
  [K in keyof TRefillsAndNettingsFormValues]: FormControl<TRefillsAndNettingsFormValues[K]>;
};

export type TRefillsAndNettingsStep = 'edit' | 'table';
