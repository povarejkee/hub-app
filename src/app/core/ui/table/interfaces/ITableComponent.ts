import { Params } from '@angular/router';
import { TInsert } from '@core/types/state.types';
import { TTableUpdateRowsCb } from '@core/ui/table/types/table.types';

export interface ITableComponent {
  updateRows: (cb: TTableUpdateRowsCb) => void;
  addRow: <T = any>(row: T, insertType?: TInsert) => void;
  editRow: <T = any>(row: T, prop: keyof T) => void;
  setParams: (queryParams: Partial<Params>) => Promise<boolean>;
  getFromParams: (key: string) => any;
  forceFetch: () => void;
}
