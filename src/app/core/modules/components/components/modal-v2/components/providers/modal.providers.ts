import { Provider } from '@angular/core';
import { ModalState } from '@core/modules/components/components/modal-v2/state';
import { provideState } from '@noda-lib/utils/state';

import { ModalViewService } from '../../services/modal.service';

export const ModalV2Providers: Provider[] = [
  ModalViewService,
  provideState(ModalState),
];
