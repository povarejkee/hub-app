import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { EnSettlementFrequency } from '@store/modules/contract/enums/contract.enums';

export const TrustedPaymentsDB = {
  form: {
    'select-options': [
      new SelectOption('Week', EnSettlementFrequency.Weekly),
      new SelectOption('Month', EnSettlementFrequency.Monthly),
      new SelectOption('Lifetime', EnSettlementFrequency.Lifetime),
    ],
  },
};
