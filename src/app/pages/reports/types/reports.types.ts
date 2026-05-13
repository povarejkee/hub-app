import { INotification } from '@core/api/signalr/interfaces/INotification';
import { ServiceAction } from '@noda-lib/utils/managers';
import { EnReportNotification } from '@store/modules/reports/enums/reports.enums';
import { IReport } from '@store/modules/reports/interfaces/IReport';

export type TReportsActions = ServiceAction<'report-remove', IReport>;

export type TReportSignalRAction = INotification<
  EnReportNotification.COMPLETED | EnReportNotification.FAILED,
  IReport
>;

export type TReportTypeIcon =
  | 'arrow_back'
  | 'file_done'
  | 'playlist_add_check_circle_black'
  | 'transactions';
