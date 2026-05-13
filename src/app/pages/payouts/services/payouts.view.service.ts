import { Injectable } from '@angular/core';
import { ExtendsFactory } from '@noda-lib/utils/managers';
import { State } from '@noda-lib/utils/managers';
import { PayoutsViewFlags } from '../states/payouts.view.flags';
import { PayoutsDB } from '../db/payouts.db';

@Injectable()
export class PayoutsViewService extends ExtendsFactory(
  State({
    flags: PayoutsViewFlags,
    db: PayoutsDB,
  })
) {}
