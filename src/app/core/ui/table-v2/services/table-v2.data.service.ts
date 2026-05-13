import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Params } from '@angular/router';
import { EnApi } from '@core/api/enums/api.enums';
import { EnPagination } from '@core/utils/pagination/enums/pagination-v2.enum';
import { isNullish } from '@noda-lib/utils/handlers';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import {
  BehaviorSubject,
  catchError,
  debounceTime,
  Observable,
  of,
  Subject,
  switchMap,
} from 'rxjs';

import { TableV2DataFlags } from '../states/table-v2.data.flags';
import { TableV2DataState } from '../states/table-v2.data.state';
import { TableAction, TableRowsRequestV2$ } from '../types/table-v2.types';

@Injectable()
export class TableV2DataService<Row extends object = any> extends ExtendsFactory(
  State({
    flags: TableV2DataFlags,
    state: TableV2DataState,
  }),
  ServiceManager<TFullManagers, TableAction, TableV2DataService>(),
) {
  public readonly fetch$: Subject<Params> = new Subject();
  public readonly rows$: BehaviorSubject<Row[]> = new BehaviorSubject<Row[]>(null);

  private get isAllowedRequest(): boolean {
    return this.getState('flags', 'isAllowedRequest');
  }

  public initFetchSub(rowsRequest$: TableRowsRequestV2$): void {
    const request$: (query: Params) => Observable<Row[]> = (query: Params) =>
      rowsRequest$(query).pipe(
        catchError((error: HttpErrorResponse) => {
          this.onError('error-fetch')(error);
          this.detectChanges('default');

          return of(null);
        }),
      );

    const next = (response: Row[]): void => {
      if (isNullish(response)) {
        this.setState('flags', 'isFetching', false);
        this.detectChanges('default');

        return;
      }

      this.action(new ServiceAction('fetch', response));

      const isNotFullResponse: boolean = response.length < EnPagination.DEFAULT_PAGE_SIZE;

      if (isNotFullResponse) {
        this.forbidRequests();
      } else {
        this.setState('flags', 'isAllowedRequest', true);
      }

      let updatedRows: Row[];

      if (this.getState('flags', 'isPaging')) {
        const currentRows: Row[] = this.getStreamValue('rows$') || [];
        updatedRows = currentRows.concat(response);
        this.setState('flags', 'isPaging', false);
      } else {
        updatedRows = response;
      }

      this.emitToStream('rows$', updatedRows);
      this.setState('flags', 'isFetching', false);
    };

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
      .subscribe({ next });
  }

  private forbidRequests(): void {
    this.setState('flags', 'isAllowedRequest', false);
  }

  public fetch(query: Params): void {
    const resetPaging: boolean = !this.isAllowedRequest && !this.getState('flags', 'isPaging');

    if (resetPaging) {
      this.setState('flags', 'isAllowedRequest', true);
      this.setState('state', 'pageNumber', 0);
    }

    this.setState('flags', 'isFetching', true);
    this.emitToStream('fetch$', query);
  }

  public destroy(): void {
    this.unsubscribe();
    this.resetStreams(['fetch$', 'rows$']);
  }
}
