import { Injectable } from '@angular/core';
import { ExtendsFactory, State } from '@noda-lib/utils/managers';

import { ShortLinksDB } from '../db/short-links.db';

@Injectable()
export class ShortLinksViewService extends ExtendsFactory(
  State({
    db: ShortLinksDB,
  }),
) {}
