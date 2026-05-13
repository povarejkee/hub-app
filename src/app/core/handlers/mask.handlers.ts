import { TGeneratorOptions } from '@core/types/maskito.types';
import { MaskitoOptions } from '@maskito/core';
import {
  maskitoCaretGuard,
  maskitoNumberOptionsGenerator,
  maskitoRemoveOnBlurPlugin,
} from '@maskito/kit';

export function calculateMask(options: TGeneratorOptions): MaskitoOptions {
  const { prefix = '', postfix = '' }: TGeneratorOptions = options;

  const { plugins, ...numberOptions }: MaskitoOptions = maskitoNumberOptionsGenerator(options);

  return {
    ...numberOptions,
    plugins: [
      ...plugins,
      maskitoRemoveOnBlurPlugin(prefix + postfix),
      maskitoCaretGuard(value => [
        prefix?.length,
        value.length - postfix?.length,
      ]),
    ],
  };
}
