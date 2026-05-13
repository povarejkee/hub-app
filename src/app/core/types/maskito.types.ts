import { ElementState } from '@maskito/core/src/lib/types';
import { maskitoNumberOptionsGenerator } from '@maskito/kit';
import { SharedDB } from 'src/app/shared/db/shared.db';

export type TMaskitoPreprocValue = {
  data: string;
  elementState: ElementState;
};

export type TGeneratorOptions = NonNullable<Parameters<typeof maskitoNumberOptionsGenerator>[0]>;

export type TMaskitoNumberMaskOptions = {
  decimalSeparator?: string;
  max?: number;
  maximumFractionDigits?: number;
  min?: number;
  prefix?: string;
};

export type TMaskitoNumberMaskGenerator = typeof SharedDB.maskitoNumberMaskGenerator;
