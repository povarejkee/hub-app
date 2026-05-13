import { Provider } from '@angular/core';

import { AccountAgreementDataService } from '../../../services/account-agreement.data.service';

export const AccountAgreementProviders: Provider[] = [
  AccountAgreementDataService,
];
