import { Provider } from '@angular/core';
import { NgxMaskConfig, provideNgxMask } from 'ngx-mask';

const maskConfig: Partial<NgxMaskConfig> = {
  validation: true,
  decimalMarker: '.',
};

export const FormInputNumberProviders: Provider[] = [provideNgxMask(maskConfig)];
