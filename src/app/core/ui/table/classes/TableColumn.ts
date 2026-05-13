import { TMaterialTabelColumn } from '@core/modules/material/material.types';
import { ITableHeadIcon } from '@core/ui/table/interfaces/ITableHeadIcon';
import { IPaginationData } from '@core/utils/pagination/interfaces/IPaginationData';
import { randomid } from '@noda-lib/utils/handlers';

import { TableFilterOption } from './TableFilterOption';

export class TableColumn<T = any> implements TMaterialTabelColumn<T> {
  public columnDef: string;
  public header: string;
  public hint: string;
  public type: string;
  public filter: boolean = null;
  public filterOption: TableFilterOption = null;
  public sort: boolean = false;
  public theadIcon: ITableHeadIcon;
  public copy: boolean = false;
  public active: boolean = true;
  public width: string = null;
  public merge: boolean = false;
  public footer: (rows: IPaginationData<any>) => number | string = null;
  public payload: any = null;
  public id: string = randomid();
  public locator: string = null;
  public cell: (cellElement: T) => unknown = (cellElement: T) => cellElement;

  constructor(params: Partial<TableColumn<T>>) {
    Object.assign(this, params);
  }
}
