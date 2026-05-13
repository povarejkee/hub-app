import {
  EnReportStatus,
  EnReportType,
} from '@store/modules/reports/enums/reports.enums';

export interface IReport {
  type: EnReportType;
  requestTime: string;
  completionTime: string;
  status: EnReportStatus;
  url: string;
  id: string;
}
