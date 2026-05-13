import { Provider } from '@angular/core';

import { AccountC2BDataService } from '../../../services/account-c2b.data.service';
import { AccountC2BViewService } from '../../../services/account-c2b.view.service';

export const AccountC2BPageProviders: Provider[] = [AccountC2BDataService, AccountC2BViewService];
