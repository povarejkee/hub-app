export interface INotification<
  ActionType extends string = string,
  Payload = unknown
> {
  type: ActionType;
  payload: Payload;
}
