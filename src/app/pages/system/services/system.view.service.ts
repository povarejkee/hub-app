import {
  ExtendsFactory,
  ServiceManager,
  SignalState,
  State,
  TOnlyDetect,
} from '@noda-lib/utils/managers';

import { SystemDB } from '../db/system.db';
import { SystemViewFlags } from '../states/system.view.flags';

export class SystemViewService extends ExtendsFactory(
  SignalState({ flags: SystemViewFlags }),
  State({
    db: SystemDB,
  }),
  ServiceManager<TOnlyDetect, null, SystemViewService>(),
) {
  public show(): void {
    this.setSignalState('flags', 'isShowMenu', true);
    this.detectChanges('default');
  }

  public hide(): void {
    this.setSignalState('flags', 'isShowMenu', false);
    this.detectChanges('default');
  }

  public toggleNav(): void {
    const isDisabledMenu: boolean = this.getSignalState('flags', 'isDisabledNav');

    if (!isDisabledMenu) {
      const status: boolean = this.getSignalState('flags', 'isShowMenu');
      this.setSignalState('flags', 'isShowMenu', !status);
      this.detectChanges('default');
    }
  }
}
