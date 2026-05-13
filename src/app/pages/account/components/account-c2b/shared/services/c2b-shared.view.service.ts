import { Injectable } from '@angular/core';
import { ExtendsFactory } from '@noda-lib/utils/managers';
import { State } from '@noda-lib/utils/managers';
import { C2BSharedDB } from '../db/c2b.shared.db';

@Injectable()
export class C2BSharedViewService extends ExtendsFactory(
  State({
    db: C2BSharedDB,
  })
) {}
