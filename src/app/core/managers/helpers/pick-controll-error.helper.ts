import { IResponseArrayError } from '@core/api/interfaces/IResponseArrayError';
import {
  getControlErrorMessages,
  getControlErrorMessagesFromArray,
} from '@core/modules/form/handlers/form.handlers';
import { RequestError, ServiceAction, TErrorEvent, TRequestError } from '@noda-lib/utils/managers';
import { TIfElse } from '@noda-lib/utils/types';
import { filter, map, merge, Observable } from 'rxjs';

// Temporary replacement for a non-public TServiceInstance
type TErrorListener<Action extends ServiceAction = ServiceAction> = {
  listenErrors: () => Observable<RequestError<TErrorEvent<Action['type']>, any>>;
};

export function pickControlErrors<
  T extends 'default' | 'pick' = 'pick',
  A extends ServiceAction = ServiceAction,
>(
  dataService: TErrorListener,
  formControlName: string[] | string,
  pickErrors: boolean = true,
): Observable<TIfElse<T, 'pick', string[], TRequestError<A>>> {
  return dataService.listenErrors().pipe(
    map((e: RequestError<TErrorEvent<A['type']>, any>) => {
      const errors: string[] = getControlErrorMessages(e.error, formControlName);

      const error: TRequestError<A> = { type: e.type, errors };

      return error;
    }),
    filter(({ errors }) => Boolean(errors.length)),
    map((err: TRequestError<A>) => {
      return pickErrors ? err.errors : err;
    }),
  ) as any;
}

export function pickControlsErrors<
  T extends 'default' | 'pick' = 'pick',
  A extends ServiceAction = ServiceAction,
>(
  dataService: TErrorListener,
  formControlNames: string[],
  pickErrors: boolean = true,
): Observable<TIfElse<T, 'pick', string[], TRequestError<A>>> {
  const streams$: Observable<string[] | TRequestError<A>>[] = formControlNames.map(name =>
    pickControlErrors(dataService, name, pickErrors),
  );

  return merge(...streams$) as any;
}

function pickControlErrorsFromArray<
  T extends 'default' | 'pick' = 'pick',
  A extends ServiceAction = ServiceAction,
>(
  dataService: TErrorListener,
  formControlName: string,
  arrayName: string,
  index: number,
  pickErrors: boolean = true,
): Observable<TIfElse<T, 'pick', string[], TRequestError<A, IResponseArrayError>>> {
  return dataService.listenErrors().pipe(
    map(({ error, type }: RequestError<TErrorEvent<A['type']>, any>) => {
      const errors: IResponseArrayError[] = getControlErrorMessagesFromArray(
        error,
        formControlName,
        arrayName,
        index,
      );

      return { type, errors };
    }),
    filter(({ errors }) => Boolean(errors.length)),
    map((e: { type: TErrorEvent<A['type']>; errors: IResponseArrayError[] }) => {
      return pickErrors ? e.errors.map(({ errorMessage }) => errorMessage) : e;
    }),
  ) as any;
}

export function pickControlsErrorsFromArray<
  T extends 'default' | 'pick' = 'pick',
  A extends ServiceAction = ServiceAction,
>(
  dataService: TErrorListener,
  formControlNames: string[],
  arrayName: string,
  index: number,
  pickErrors: boolean = true,
): Observable<TIfElse<T, 'pick', string[], TRequestError<A, IResponseArrayError>>> {
  const streams$: Observable<string[] | TRequestError<A, IResponseArrayError>>[] =
    formControlNames.map((name: string) =>
      pickControlErrorsFromArray(dataService, name, arrayName, index, pickErrors),
    );

  return merge(...streams$) as any;
}
