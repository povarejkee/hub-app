import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Params } from '@angular/router';
import { EnApi } from '@core/api/enums/api.enums';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { BehaviorSubject, of, Subject } from 'rxjs';
import { catchError, debounceTime, switchMap } from 'rxjs/operators';

import { TableDataFlags } from '../states/table.data.flags';
import { TableAction, TableRowsRequest$ } from '../types/table.types';

@Injectable()
export class TableDataService<Row extends object = any> extends ExtendsFactory(
  State({
    flags: TableDataFlags,
  }),
  ServiceManager<TFullManagers, TableAction, TableDataService>(),
) {
  public readonly fetch$: Subject<Params> = new Subject();
  public readonly rows$: BehaviorSubject<IPaginationData<Row>> = new BehaviorSubject(null);

  constructor() {
    super();
  }

  public initFetchSub(rowsRequest$: TableRowsRequest$): void {
    const request$ = (query: Params) =>
      rowsRequest$(query).pipe(
        catchError((error: HttpErrorResponse) => {
          this.onError('error-fetch')(error);
          this.detectChanges('default');

          return of(new PaginationData([], 0));
        }),
      );

    this.getStream('fetch$')
      .pipe(
        debounceTime(EnApi.DEBOUNCE_TIME),
        switchMap((query: Params) => {
          this.setState('flags', 'isFetching', true);
          this.detectChanges('fetch');

          return request$(query);
        }),
        this.untilDestroyed(),
      )
      .subscribe({
        next: (response: IPaginationData<Row>) => {
          this.setState('flags', 'isFetching', false);
          this.action(new ServiceAction('fetch', response));
          this.emitToStream('rows$', response);
        },
      });
  }

  public fetch(query: Params): void {
    this.emitToStream('fetch$', query);
  }

  public destroy(): void {
    this.resetStates(['flags']);
    this.unsubscribe();
  }
}
