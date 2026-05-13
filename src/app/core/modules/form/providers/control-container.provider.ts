import { inject, Provider } from '@angular/core';
import { ControlContainer } from '@angular/forms';

export const ControlContainerProvider: Provider = {
  provide: ControlContainer,
  useFactory: (): ControlContainer => inject(ControlContainer, { skipSelf: true }),
};
