import { Injectable } from '@angular/core';
import { ExtendsFactory, State, ServiceManager } from '@noda-lib/utils/managers';

import { TransactionsDB } from '../db/transactions.db';
import { TransactionsViewFlags } from '../states/transactions.view.flags';

@Injectable()
export class TransactionsViewService extends ExtendsFactory(
  State({
    flags: TransactionsViewFlags,
    db: TransactionsDB,
  }),
  ServiceManager(),
) {}
