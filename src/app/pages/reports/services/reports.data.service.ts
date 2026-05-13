import { Injectable } from '@angular/core';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { IPage } from '@core/utils/pagination/interfaces/IPage';
import {
  ExtendsFactory,
  ServiceAction,
  ServiceManager,
  State,
  TFullManagers,
} from '@noda-lib/utils/managers';
import { IReport } from '@store/modules/reports/interfaces/IReport';
import { ReportsController } from '@store/modules/reports/reports.controller';

import { ReportsFlags } from '../states/reports.data.flags';
import { TReportsActions } from '../types/reports.types';

@Injectable()
export class ReportsDataService extends ExtendsFactory(
  State({ flags: ReportsFlags }),
  ServiceManager<TFullManagers, TReportsActions>(),
) {
  constructor(private reportsController: ReportsController) {
    super();
  }

  public getReports(): TableRowsRequest$<IReport> {
    return (query: IPage) => this.reportsController.getReports(query);
  }

  public removeReport(report: IReport): void {
    this.setState('flags', 'isRemovedReport', true);

    const next = () => {
      this.action(new ServiceAction('report-remove', report));
      this.setState('flags', 'isRemovedReport', false);
    };

    this.reportsController.removeReport(report.id).pipe(this.untilDestroyed()).subscribe(next);
  }

  public destroy(): void {
    this.resetStates(['flags']);
  }
}
