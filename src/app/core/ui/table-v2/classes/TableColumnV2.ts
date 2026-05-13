import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { randomid } from '@noda-lib/utils/handlers';

import { ITableColumn } from '../interfaces/ITableColumn';

export class TableColumnV2<T = any> implements ITableColumn<T> {
  public prop: string;
  public name: string;
  public type: string;
  public minWidth: number = 100;
  public maxWidth: number = null;
  public width: number = null;
  public filter: boolean = null;
  public filterOption: TableFilterOption = null;
  public sort: boolean = false;
  public copy: boolean = false;
  public active: boolean = true;
  public resizable: boolean = false;
  public id: string = randomid();
  public locator: string = null;
  public hint: string = null;
  public cell: (cellElement: T) => unknown = (cellElement: T) => cellElement;
  constructor(params: Partial<TableColumnV2<T>>) {
    Object.assign(this, params);
  }
}
