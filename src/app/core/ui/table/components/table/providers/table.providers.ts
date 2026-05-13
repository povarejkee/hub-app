import { Provider } from '@angular/core';

import { TableDataService } from '../../../services/table.data.service';
import { TableViewService } from '../../../services/table.view.service';

export const TableProviders: Provider[] = [TableDataService, TableViewService];
