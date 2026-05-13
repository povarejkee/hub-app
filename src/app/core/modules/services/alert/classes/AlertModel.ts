import { EnAlert } from '@core/modules/services/alert/enums';

export class AlertModel {
  constructor(
    public content: string,
    public type: keyof typeof EnAlert,
    public label?: string,
  ) {}
}
