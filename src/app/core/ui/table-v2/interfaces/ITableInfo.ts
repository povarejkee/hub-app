import { TableColumnV2 } from '../classes/TableColumnV2';
import { IEmptyMessage } from './IEmptyMessage';

export interface ITableConfig {
  columns: TableColumnV2[];
  emptyMessage: IEmptyMessage;
  header?: string;
}
