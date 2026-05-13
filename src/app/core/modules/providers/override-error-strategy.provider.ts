import { Provider } from '@angular/core';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';

export const OverrideErrorStrategyProvider: Provider[] = [
  OverrideErrorStrategyService,
];
