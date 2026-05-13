import { Injectable } from '@angular/core';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';

import { WelcomeDB } from '../db/welcome.db';

@Injectable()
export class WelcomeViewService extends ExtendsFactory(
  State({
    db: WelcomeDB,
  }),
) {}
