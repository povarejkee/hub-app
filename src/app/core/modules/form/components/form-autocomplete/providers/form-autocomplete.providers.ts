import { Provider } from '@angular/core';
import { NgxMaskConfig, provideNgxMask } from 'ngx-mask';

const maskConfig: Partial<NgxMaskConfig> = {
  validation: true,
};

export const FormAutocompleteProviders: Provider[] = [provideNgxMask(maskConfig)];
