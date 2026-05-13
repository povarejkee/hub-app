export interface ISimpleOption<V = any, ID = any> {
  title: string;
  value: V;
  id?: ID;
}
