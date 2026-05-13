import { FormControl } from '@angular/forms';
import { ServiceAction } from '@noda-lib/utils/managers';
import { ITrustedPayments } from '@store/modules/trusted-payments/interfaces/ITrustedPayments';

export type TTrustedPaymentsActions =
  | ServiceAction<'get-trusted-payments', ITrustedPayments>
  | ServiceAction<'save-trusted-payments', ITrustedPayments>;

export type TTrustedPaymentsFormValues = Omit<ITrustedPayments, 'isEnabled'>;
export type TTrustedPaymentsForm = {
  [K in keyof TTrustedPaymentsFormValues]: FormControl<TTrustedPaymentsFormValues[K]>;
};
