import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  ContentChild,
  ElementRef,
  HostListener,
  Inject,
  Input,
  input,
  InputSignal,
  OnDestroy,
  OnInit,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  TemplateRef,
  ViewChild,
  WritableSignal,
} from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { TableActionError } from '@core/ui/table/types/table.types';
import { ITableEvent } from '@core/ui/table-v2/interfaces/ITableEvent';
import { PageV2 } from '@core/utils/pagination/classes/PageV2';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Cache, Initialize, OnChange } from '@noda-lib/utils/decorators';
import {
  condition,
  excludeObjProps,
  getNextSortDirection,
  isNullish,
  nativeElement,
  testIncludeWord,
} from '@noda-lib/utils/handlers';
import { WINDOW } from '@noda-lib/utils/injection';
import { OnInitDetectChanges, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { TSortDirection } from '@noda-lib/utils/types';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { Observable } from 'rxjs';

import { TableColumnV2 } from '../../classes/TableColumnV2';
import { IEmptyMessage } from '../../interfaces/IEmptyMessage';
import { TableV2DataService } from '../../services/table-v2.data.service';
import { TableV2ViewService } from '../../services/table-v2.view.service';
import { TableV2DataFlags } from '../../states/table-v2.data.flags';
import {
  TableRowsRequestV2$,
  TGetCurrentFilterReturnType,
  TInsertType,
  TNonFilterParam,
  TTableLoaderMode,
  TTableUpdateRowsCb,
} from '../../types/table-v2.types';
import { TableComponentImports } from './imports/table.imports';
import { TableComponentProviders } from './providers/table.providers';

@UntilDestroy()
@Component({
    selector: 'ng-table-v2',
    templateUrl: './table.component.html',
    styleUrls: ['./table.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: TableComponentImports,
    providers: TableComponentProviders
})
export class TableV2Component<T>
  implements OnInit, OnDestroy, OnInitDetectChanges, OnInitErrorsListener
{
  private readonly nonFilterParams: TNonFilterParam[] = this.viewService.getDataFromDB([
    'non-filter-params',
  ]);

  public readonly dataFlags: TableV2DataFlags = this.dataService.getFullState('flags');

  protected readonly rows$: Observable<unknown[]> = this.dataService.getStream('rows$');
  protected readonly columns$: Observable<TableColumnV2[]> = this.viewService.getStream('columns$');

  protected readonly rowClick: OutputEmitterRef<T> = output<T>();

  protected readonly columns: InputSignal<TableColumnV2[]> = input.required();
  protected readonly emptyMessage: InputSignal<IEmptyMessage> = input.required();

  protected readonly rowsRequest: InputSignal<TableRowsRequestV2$> = input();

  protected readonly defaultSortField: InputSignal<string> = input();
  protected readonly header: InputSignal<string> = input();
  protected readonly cellSize: InputSignal<'l' | 'm'> = input('m');

  protected readonly clickableRow: InputSignal<boolean> = input(false);
  protected readonly hasPaging: InputSignal<boolean> = input(true);
  protected readonly scrollBarH: InputSignal<boolean> = input(true);
  protected readonly scrollBarV: InputSignal<boolean> = input(true);

  protected isActionsColumnExist: Signal<boolean> = computed(() =>
    this.columns() ? Boolean(this.viewService.getColumnByProp('actions')) : false,
  );

  protected isFetchError: WritableSignal<boolean> = signal(false);

  protected get pageNumber(): number {
    return this.dataService.getState('state', 'pageNumber');
  }

  @ContentChild('TableCellTemplate', { read: TemplateRef })
  protected tableCellTemplate: TemplateRef<unknown>;

  @ViewChild('tableRef')
  private ngxDatatable: DatatableComponent;

  @Input('rows')
  private set _rows(value: unknown[]) {
    if (value) {
      this.changeRows(value);
    }
  }
  @Input({ required: true }) private set width(value: number) {
    this.setPropertyToHost('--table-width', value);
  }
  @Input() private set paddingLeft(value: number) {
    this.setPropertyToHost('--padding-left', value);
  }

  constructor(
    private dataService: TableV2DataService,
    private viewService: TableV2ViewService,
    public activatedRoute: ActivatedRoute,
    private router: Router,
    private el: ElementRef,
    private cdr: ChangeDetectorRef,
    @Inject(WINDOW) private window: Window,
  ) {}

  @Initialize()
  initDetectChangesListener(): void {
    this.dataService
      .listenDetectChanges()
      .pipe(untilDestroyed(this))
      .subscribe((): void => {
        this.cdr.detectChanges();
      });

    this.viewService
      .listenDetectChanges()
      .pipe(untilDestroyed(this))
      .subscribe((): void => {
        this.cdr.detectChanges();
      });
  }

  @Initialize()
  initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe((error: TableActionError): void => {
        switch (error.type) {
          case 'error-fetch': {
            this.afterFetchError();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Cache(true)
  protected getTableLoaderMode(): TTableLoaderMode {
    return this.header ? 'small' : 'default';
  }

  @HostListener('window:resize')
  private recalculateColumnsWidth(): void {
    this.ngxDatatable?.recalculate();
  }

  @Bind()
  protected getRowClass(): string {
    return condition(this.clickableRow(), 'clickable', '');
  }

  @OnChange('columns')
  private initColumns(): void {
    this.viewService.initColumns(this.columns());
  }

  ngOnInit(): void {
    if (this.rowsRequest()) {
      this.dataService.initFetchSub(this.rowsRequest());
      this.initRouterSub();
      this.initDefaultSort();
    }
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  public showMore(): void {
    if (!this.dataFlags.isFetching && this.dataFlags.isAllowedRequest && this.hasPaging()) {
      this.isFetchError.set(false);
      this.dataService.setState('flags', 'isPaging', true);
      this.dataService.setState('state', 'pageNumber', this.pageNumber + 1);
      this.fetch({ ...this.getCurrentQuery(), pageNumber: this.pageNumber });
    }
  }

  private afterFetchError(): void {
    this.isFetchError.set(true);

    if (this.pageNumber > 0) {
      this.dataService.setState('state', 'pageNumber', this.pageNumber - 1);
    }
  }

  private async setParams(queryParams: Partial<Params>): Promise<boolean> {
    return this.router.navigate([], {
      queryParams,
      queryParamsHandling: 'merge',
    });
  }

  public changeRows(rows: unknown[]): void {
    this.dataService.emitToStream('rows$', rows);
  }

  public updateRows(cb: TTableUpdateRowsCb): void {
    const updatedRows: unknown[] = cb(this.rows);

    this.changeRows(updatedRows);
  }

  public addRow(row: T, insertType: TInsertType = 'beginning'): void {
    const updatedRows: unknown[] = this.insertRow(row, insertType);

    this.changeRows(updatedRows);
  }

  public removeColumns(columnProps: string[]): void {
    const currentCols: TableColumnV2[] = this.viewService.getStreamValue('columns$');
    const filteredCols: TableColumnV2[] = currentCols.filter((column: TableColumnV2) => {
      return !columnProps.includes(column.prop);
    });

    this.viewService.updateColumns(filteredCols);
  }

  public getCurrentQuery(): Params {
    const { queryParams }: Params = this.activatedRoute.snapshot;

    return queryParams;
  }

  public getCurrentFilter(): TGetCurrentFilterReturnType {
    const query: Params = this.getCurrentQuery();

    return excludeObjProps(query, this.nonFilterParams);
  }

  public get rows(): unknown[] {
    return this.dataService.getStreamValue('rows$');
  }

  public editRow(row: T, prop: keyof T): void {
    const items: unknown[] = this.dataService.getStreamValue('rows$');
    const idx: number = this.rows.findIndex(r => r[prop] === row[prop]);

    if (idx !== -1) {
      items[idx] = row;
    }

    this.dataService.emitToStream('rows$', items.concat());
  }

  protected onRowActivate(e: ITableEvent<T>): void {
    const isSelection: boolean = this.window.getSelection().toString().trim().length > 0;

    if (e.type === 'click' && !isSelection) {
      this.rowClick.emit(e.row);
    }
  }

  protected getSortIcon(prop: string): string {
    const sortDirection: TSortDirection = this.getSortedDir(prop);

    switch (sortDirection) {
      case 'asc': {
        return 'sort_up';
      }
      case 'desc': {
        return 'sort_down';
      }
      default: {
        return 'unfold_more';
      }
    }
  }

  protected async sortColumn(prop: string, direction?: TSortDirection): Promise<void> {
    const sort: TSortDirection = this.getSortedDir(prop);
    const sortDir: TSortDirection = direction ?? getNextSortDirection(sort);
    const query: Pick<Params, 'orderBy'> = {
      orderBy: null,
    };

    if (sortDir) {
      query.orderBy = `${prop} ${sortDir}`;
    }

    this.sort(query);
  }

  private fetch(query: Params): void {
    this.dataService.fetch(query);
  }

  private getFromParams(key: string): string {
    return this.activatedRoute.snapshot.queryParamMap.get(key);
  }

  private initRouterSub(): void {
    this.activatedRoute.queryParams.pipe(untilDestroyed(this)).subscribe((params: Params) => {
      const query: Params = Object.assign(new PageV2(), params);
      const filter: TGetCurrentFilterReturnType = this.getCurrentFilter();
      this.viewService.setState('state', 'filter', filter);

      this.fetch(query);
    });
  }

  private initDefaultSort(): void {
    const orderBy: string = this.getFromParams('orderBy');
    const isCanApplyDefaultSort: boolean =
      isNullish(orderBy) && !isNullish(this.defaultSortField());

    if (isCanApplyDefaultSort) {
      this.sortColumn(this.defaultSortField(), 'desc');
    }
  }

  private getSortedDir(prop: string): TSortDirection {
    const orderBy: string = this.getFromParams('orderBy');

    if (!orderBy || !testIncludeWord(orderBy, prop)) {
      return '';
    }

    const [, dir]: string[] = orderBy.split(' ');

    return dir as TSortDirection;
  }

  private async sort(query: Pick<Params, 'orderBy'>): Promise<void> {
    await this.setParams(query);
  }

  private insertRow(row: unknown, insertType: TInsertType): unknown[] {
    switch (insertType) {
      case 'beginning': {
        return [row, ...this.rows];
      }
      case 'end': {
        return this.rows.concat(row);
      }
    }
  }

  private setPropertyToHost(property: string, value: number): void {
    nativeElement(this.el).style.setProperty(property, `${value}px`);
  }
}
