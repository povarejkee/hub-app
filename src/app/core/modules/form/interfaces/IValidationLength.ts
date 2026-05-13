import { ISimple } from '@noda-lib/utils/interfaces';

export interface IValidationLength
  extends Record<'min' | 'max', ISimple<number>> {}
