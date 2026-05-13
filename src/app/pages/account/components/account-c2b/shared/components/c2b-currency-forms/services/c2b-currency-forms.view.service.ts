import { Injectable } from '@angular/core';
import { ExtendsFactory, ServiceManager, State } from '@noda-lib/utils/managers';

import { C2BSharedDB } from '../../../db/c2b.shared.db';
import { C2BCurrencyFormsViewState } from '../states/c2b-currency-forms.view.state';

@Injectable()
export class C2BCurrencyFormsViewService extends ExtendsFactory(
  State({
    state: C2BCurrencyFormsViewState,
    db: C2BSharedDB,
  }),
  ServiceManager(),
) {
  public destroy(): void {
    this.resetStates(['state']);
  }
}
