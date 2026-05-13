import { Injectable } from '@angular/core';
import { ExtendsFactory, ServiceManager, State } from '@noda-lib/utils/managers';

import { MerchantsDB } from '../db/merchants.db';
import { MerchantsViewFlags } from '../states/merchants.view.flags';

@Injectable()
export class MerchantsViewService extends ExtendsFactory(
  State({
    flags: MerchantsViewFlags,
    db: MerchantsDB,
  }),
  ServiceManager(),
) {}
