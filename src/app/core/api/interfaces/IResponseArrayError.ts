import { IResponseError } from './IResponseError';

export interface IResponseArrayError extends IResponseError {
  index: number;
  arrayName: string;
}
