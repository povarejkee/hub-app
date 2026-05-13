import { Provider } from '@angular/core';

import { TableV2DataService } from '../../../services/table-v2.data.service';
import { TableV2ViewService } from '../../../services/table-v2.view.service';

export const TableComponentProviders: Provider[] = [TableV2DataService, TableV2ViewService];
