import { TStatus } from '@core/types/state.types';

export class AccountC2BNotification {
  constructor(public status: TStatus, public description: string) {}
}
