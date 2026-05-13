import { Injectable } from '@angular/core';

import { State } from '@noda-lib/utils/managers';
import { ExtendsFactory } from '@noda-lib/utils/managers';

import { TrustedPaymentsDB } from '@page/trusted-payments/db/trusted-payments.db';

@Injectable()
export class TrustedPaymentsViewService extends ExtendsFactory(
  State({
    db: TrustedPaymentsDB,
  })
) {}
