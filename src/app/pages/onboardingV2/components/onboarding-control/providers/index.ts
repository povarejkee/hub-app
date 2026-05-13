import { Provider } from '@angular/core';
import { provideFormErrorsComponentMap } from '@noda-lib/assets/form';
import { StringLimitPipe } from '@noda-lib/utils/pipes';

export const OnboardingControlComponentProviders: Provider[] = [
  StringLimitPipe,
  provideFormErrorsComponentMap({
    controlEntityList: {
      required: 'Add at least one director and business owner',
    },
  }),
];
