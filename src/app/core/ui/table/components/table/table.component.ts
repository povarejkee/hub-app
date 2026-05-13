import { HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  EventEmitter,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { LegacyPageEvent as PageEvent } from '@angular/material/legacy-paginator';
import { MatLegacyTable as MatTable } from '@angular/material/legacy-table';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { TFormControl } from '@core/modules/form/types/form.types';
import { NSMaterial } from '@core/modules/material/material.namespace';
import { TInsert } from '@core/types/state.types';
import { Page } from '@core/utils/pagination/classes/Page';
import { PaginationData } from '@core/utils/pagination/classes/PaginationData';
import { PaginationDataManager } from '@core/utils/pagination/classes/PaginationData.manager';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import {
  assign,
  excludeObjProps,
  getNextSortDirection,
  isEmptyObject,
  isEqual,
  isNotNullish,
  isNullish,
  setObjectValues,
  testIncludeWord,
} from '@noda-lib/utils/handlers';
import { TWindowDocument, WINDOW } from '@noda-lib/utils/injection';
import { OnInitErrorsListener } from '@noda-lib/utils/managers';
import { TSortDirection } from '@noda-lib/utils/types';
import { Observable } from 'rxjs';

import { TableColumn } from '../../classes/TableColumn';
import { TableToggleColumn } from '../../classes/TableToggleColumn';
import { ITableComponent } from '../../interfaces/ITableComponent';
import { TableDataService } from '../../services/table.data.service';
import { TableViewService } from '../../services/table.view.service';
import { TableDataFlags } from '../../states/table.data.flags';
import { TableViewFlags } from '../../states/table.view.flags';
import { TableViewState } from '../../states/table.view.state';
import {
  TableActionError,
  TableRowsRequest$,
  TGetCurrentFilterReturnType,
  TLoaderContentMode,
  TNonFilterParam,
  TTableUpdateRowsCb,
} from '../../types/table.types';
import { TableImports } from './imports/table.imports';
import { TableProviders } from './providers/table.providers';

@UntilDestroy()
@Component({
  selector: 'ng-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  providers: TableProviders,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: TableImports,
})
export class TableComponent
  implements OnInit, OnDestroy, AfterViewInit, ITableComponent, OnInitErrorsListener
{
  public rows$: Observable<IPaginationData<unknown>> = this.dataService.getStream('rows$');
  public columns$: Observable<TableColumn[]> = this.viewService.getStream('columns$');

  public readonly dataFlags: TableDataFlags = this.dataService.getFullState('flags');
  public readonly viewFlags: TableViewFlags = this.viewService.getFullState('flags');
  public readonly viewState: TableViewState = this.viewService.getFullState('state');

  private readonly nonFilterParams: TNonFilterParam[] = this.viewService.getDataFromDB([
    'non-filter-params',
  ]);

  @Input()
  public mode: 'default' | 'filtered' | 'transparent' = 'default';
  @Input() public headerTitle: string;
  @Input() public emptyMessage: string = 'No rows yet';
  @Input() public fixedLayout: boolean = false;
  @Input() public defaultFilter: Params = null;
  @Input() public defaultSortField: string = null;
  @Input('columns') public tableColumns: TableColumn[];
  @Input()
  public sizeOptions: number[] = NSMaterial.SizeOptions as number[];
  @Input() public clickableRow: boolean = false;
  @Input() public hideColumnsToggle: boolean = false;
  @Input() public errorCb: (payload: unknown) => void;
  @Input('rowsRequest')
  public rowsRequest$: TableRowsRequest$;

  @Output('rowClick')
  private _rowClick: EventEmitter<any> = new EventEmitter<any>();
  @Output('initialize')
  private _initialize: EventEmitter<any> = new EventEmitter<any>();

  @ViewChild('tableRef', { read: MatTable })
  public tableRef$: MatTable<unknown>;
  @ContentChild('TableHeaderTemplate', { read: TemplateRef })
  public tableHeaderTemplate: TemplateRef<unknown>;
  @ContentChild('TableCellTemplate', { read: TemplateRef })
  public tableCellTemplate: TemplateRef<unknown>;
  @ContentChild('TableDetailsTemplate', { read: TemplateRef })
  public tableDetailsTemplate: TemplateRef<unknown>;

  @Input('rows')
  public set _rows(value: PaginationData<unknown>) {
    if (value) {
      setTimeout(() => {
        this.changeRows(value);
      }, 0);
    }
  }

  constructor(
    private cdr: ChangeDetectorRef,
    public activatedRoute: ActivatedRoute,
    private router: Router,
    private dataService: TableDataService,
    public viewService: TableViewService,
    @Inject(WINDOW) private window: TWindowDocument,
  ) {}

  @Initialize()
  initDetectionChanges(): void {
    this.dataService
      .listenDetectChanges()
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.cdr.detectChanges();
      });

    this.viewService
      .listenDetectChanges()
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe((error: TableActionError) => {
        const type = error.type;
        switch (type) {
          case 'error-fetch': {
            this.afterFetchError(error.error);
            break;
          }
        }
      });
  }

  @Bind()
  public filterActiveColumns(columns: TableColumn[]): TableColumn[] {
    return columns.filter(c => c.active);
  }

  ngOnInit(): void {
    this.viewService.initColumns(this.tableColumns);

    if (this.rowsRequest$) {
      this.dataService.initFetchSub(this.rowsRequest$);
      this.initDefaultSort();
      this.initDefaultFilter();
      this.initRouterSub();
    }
  }

  ngAfterViewInit(): void {
    this._initialize.emit();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
    this.dataService.resetStreams(['fetch$', 'rows$']);
  }

  private afterFetchError(error: HttpErrorResponse): void {
    if (this.errorCb) {
      this.errorCb(error);
    }
  }

  private initRouterSub(): void {
    this.activatedRoute.queryParams.pipe(untilDestroyed(this)).subscribe((params: Params) => {
      const query: Params = Object.assign(new Page(this.sizeOptions[0]), params);
      const filter: TGetCurrentFilterReturnType = this.getCurrentFilter();
      this.viewService.setState('state', 'filter', filter);

      this.fetch(query);
    });
  }

  private initDefaultSort(): void {
    const orderBy: string = this.getFromParams('orderBy');
    const isCanApplyDefaultSort: boolean = isNullish(orderBy) && !isNullish(this.defaultSortField);

    if (isCanApplyDefaultSort) {
      const column: TableColumn = this.viewService.getColumnByDef(this.defaultSortField);

      this.sortColumn(column, 'desc');
    }
  }

  private initDefaultFilter(): void {
    const isCanApplyDefaultFilter: boolean = !isNullish(this.defaultFilter);

    if (isCanApplyDefaultFilter) {
      this.filter(this.defaultFilter);
    }
  }

  public trackByCellFn<T extends { id?: unknown }>(index: number, item: T): T['id'] | number {
    if (typeof item === 'object' && 'id' in item) {
      return item.id;
    }

    return index;
  }

  public loaderContentMode(rows: IPaginationData<any>): TLoaderContentMode {
    return rows.items.length <= 3 ? 'small' : 'standard';
  }

  public loaderContentDiameter(rows: IPaginationData<any>): number {
    return rows.items.length <= 3 ? 40 : 100;
  }

  public rowClick(row: unknown): void {
    const isSelection: boolean = this.window.getSelection().toString().trim().length > 0;

    if (!isSelection) {
      this._rowClick.emit(row);
    }
  }

  public updateRows(cb: TTableUpdateRowsCb): void {
    const rows: IPaginationData<unknown> = this.dataService.getStreamValue('rows$');
    const updatedRows: IPaginationData<unknown> = cb(rows);

    this.dataService.emitToStream('rows$', updatedRows);
  }

  public changeRows(rows: IPaginationData<unknown>): void {
    this.dataService.emitToStream('rows$', rows);
  }

  public changeColumns(cb: (cols: TableColumn[]) => TableColumn[]): void {
    const currentCols: TableColumn[] = this.viewService.getStreamValue('columns$');
    const updateColumns: TableColumn[] = cb(currentCols);

    this.viewService.updateColumns(updateColumns);
  }

  public removeColumns(columnDefs: string[]): void {
    const currentCols: TableColumn[] = this.viewService.getStreamValue('columns$');
    const filteredCols: TableColumn[] = currentCols.filter((column: TableColumn) => {
      return !columnDefs.includes(column.columnDef);
    });

    this.viewService.updateColumns(filteredCols);
  }

  public getRows<T>(): IPaginationData<T> {
    return this.dataService.getStreamValue('rows$');
  }

  public addRow<T = any>(row: T, insertType: TInsert = 'end'): void {
    const rows: IPaginationData<any> = this.dataService.getStreamValue('rows$');
    const updatedRows: IPaginationData<any> = new PaginationDataManager(rows).insertItem(
      row,
      insertType,
    );

    this.dataService.emitToStream('rows$', updatedRows);
  }

  public editRow<T = any>(row: T, prop: keyof T): void {
    const { items, totalItems }: IPaginationData<any> = this.dataService.getStreamValue('rows$');
    const idx: number = items.findIndex(r => r[prop] === row[prop]);

    if (~idx) {
      items[idx] = row;
    }

    this.dataService.emitToStream('rows$', new PaginationData(items.concat(), totalItems));
  }

  public isDisabledResetFiltersBtn(): boolean {
    const filters: TGetCurrentFilterReturnType = this.getCurrentFilter();
    const isEmptyFilters: boolean = isEmptyObject(filters);

    return isEmptyFilters;
  }

  public isDisabledSortedBtn(): boolean {
    return !this.activatedRoute.snapshot.queryParamMap.has('orderBy');
  }

  public get isExistFooterColumn(): boolean {
    const footerColumn: TableColumn = this.tableColumns.find(c => isNotNullish(c.footer));

    return Boolean(footerColumn);
  }

  public getFooterCellText(column: TableColumn, rows: IPaginationData<any>): number | string {
    return isNotNullish(column.footer) ? column.footer(rows) : '';
  }

  public getFromParams(key: string): any {
    return this.activatedRoute.snapshot.queryParamMap.get(key);
  }

  private isSortedColumn({ columnDef }: TableColumn): boolean {
    const orderBy: string = this.getQueryItem('orderBy');

    if (orderBy) {
      const [columnName] = orderBy.split(' ');

      return isEqual(columnDef, columnName);
    }

    return false;
  }

  public setColumnsList(columns: TableToggleColumn[]): void {
    const updatedColumns: TableColumn[] = this.viewService.setColumnsList(columns);
    const hideColumns: TableColumn[] = updatedColumns.filter(c => !c.active);

    this.resetColumnsFilter(hideColumns);
  }

  private resetColumnsFilter(columns: TableColumn[]): void {
    const query: Params = columns.reduce<any>((accum, column) => {
      const { columnDef } = column;
      const isFiltered: boolean = Boolean(this.getQueryItem(columnDef));
      const isSorted: boolean = this.isSortedColumn(column);

      if (isSorted) {
        accum.orderBy = null;
      }

      if (isFiltered) {
        accum[columnDef] = null;
      }

      return accum;
    }, {});

    if (!isEmptyObject(query)) {
      this.setParams(query);
    }
  }

  public getParsedQuery(controlType: TFormControl): Params {
    return Object.entries(this.getCurrentQuery()).reduce((accum, [key, value]) => {
      if (controlType !== 'input-text') {
        const isInteger: boolean = value && String(+value) === value;
        const isBoolean: boolean = ['true', 'false'].includes(value);

        if (isInteger || isBoolean) {
          value = JSON.parse(value);
        }
      }

      (accum as any)[key] = value;

      return accum;
    }, {});
  }

  public getCurrentQuery(): Params {
    const { queryParams } = this.activatedRoute.snapshot;

    return queryParams;
  }

  public getQueryItem(key: string): any {
    const { queryParams } = this.activatedRoute.snapshot;

    return queryParams[key];
  }

  public filter(filter: Params): void {
    this.setParams(assign(filter, { pageNumber: 0 }));
  }

  public getCurrentFilter(): TGetCurrentFilterReturnType {
    const query: Params = this.getCurrentQuery();

    return excludeObjProps(query, this.nonFilterParams);
  }

  public isActiveSortColumn(columnDef: string): boolean {
    return Boolean(this.getSortedDir(columnDef));
  }

  public getSortedDir(columnDef: string): TSortDirection {
    const orderBy: string = this.activatedRoute.snapshot.queryParamMap.get('orderBy');

    if (!orderBy || !testIncludeWord(orderBy, columnDef)) return '';

    const [, dir] = orderBy.split(' ');

    return dir as TSortDirection;
  }

  public async sortColumn(column: TableColumn, dir?: TSortDirection): Promise<void> {
    if (column.sort) {
      const { columnDef } = column;
      const sort = this.getSortedDir(columnDef);
      const sortDir: TSortDirection = dir ?? getNextSortDirection(sort);
      const query: Pick<Params, 'orderBy'> = {
        orderBy: null,
      };

      if (Boolean(sortDir)) query.orderBy = `${columnDef} ${sortDir}`;

      this.sort(query);
    }
  }

  public async sort(query: Pick<Params, 'orderBy'>): Promise<void> {
    await this.setParams(query);
  }

  public resetFilters(): void {
    const currentFilters: TGetCurrentFilterReturnType = this.getCurrentFilter();
    const clearFilters: Params = setObjectValues(currentFilters, null);
    const params = assign(clearFilters, { pageNumber: 0 });

    this.setParams(params);
  }

  public resetSort(): void {
    this.sort({ orderBy: null });
  }

  public setPage(event: PageEvent): void {
    const { pageSize, pageIndex: pageNumber } = event;

    this.setParams({ pageSize, pageNumber });
  }

  public setParams(queryParams: Partial<Params>): Promise<boolean> {
    return this.router.navigate([], {
      queryParams,
      queryParamsHandling: 'merge',
    });
  }

  public fetch(query: Params): void {
    this.dataService.fetch(query);
  }

  public forceFetch(): void {
    const query: Params = this.getCurrentQuery();

    this.fetch(query);
  }
}
