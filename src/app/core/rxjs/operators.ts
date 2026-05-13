import { OperatorFunction, pipe } from 'rxjs';
import { map } from 'rxjs/operators';

export function mapArray<T, R>(
  mapCallback: (value: T, index: number, array: T[]) => R,
): OperatorFunction<T[], R[]> {
  return pipe(map((array: T[]) => array.map(mapCallback)));
}

export function filterArray<T>(
  filterCallback: (value: T, index: number, array: T[]) => boolean,
): OperatorFunction<T[], T[]> {
  return pipe(map((array: T[]) => array.filter(filterCallback)));
}
