import { ListOption } from '@core/classes/ListOption';
import { TIconMode, TStatus } from '@core/types/state.types';
import { ServiceAction } from '@noda-lib/utils/managers';
import { EnWelcomeStepValue } from '@page/welcome/enums/welcome.enums';
import { IWelcomeStep } from '@page/welcome/interfaces/IWelcomeStep';
import { EnManagerContact } from '@store/modules/managers/enums/managers.enums';
import { IManager, IManagerContact } from '@store/modules/managers/interfaces/IManager';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

export type TWelcomeDataActions =
  | ServiceAction<'get-account-manager', IManager>
  | ServiceAction<'get-account-merchant', IMerchant>
  | ServiceAction<'get-steps', IWelcomeStep[]>;

export type TWelcomeViewStep = ListOption<
  null,
  {
    title: string;
    item: IWelcomeStep;
    type: Extract<TStatus, 'default' | 'success' | 'warning'>;
    actionTitle: string;
    path: string;
    tags: ListOption<['title', 'icon']>[];
    description: string;
  },
  EnWelcomeStepValue
>;

export type TWelcomeContactOption = ListOption<
  ['title', 'icon'],
  { item: IManagerContact; iconMode: TIconMode }
> & { id: EnManagerContact };
