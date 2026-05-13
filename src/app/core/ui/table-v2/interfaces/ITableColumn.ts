export interface ITableColumn<T> {
  prop: string;
  name: string;
  cell: (cellElement: T) => T[keyof T] | unknown;
}
