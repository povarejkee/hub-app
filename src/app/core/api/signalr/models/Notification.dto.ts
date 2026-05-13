import { INotification } from '../interfaces/INotification';

export class NotificationDto<A extends string = string, P = unknown>
  implements INotification<A, P>
{
  constructor(public type: A, public payload: P = null) {}
}
