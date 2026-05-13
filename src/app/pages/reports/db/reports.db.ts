import { formatDate } from '@angular/common';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableFilterOption } from '@core/ui/table/classes/TableFilterOption';
import { isValidDate } from '@noda-lib/utils/handlers';
import {
  EnReport,
  EnReportNotification,
  EnReportStatus,
  EnReportType,
} from '@store/modules/reports/enums/reports.enums';
import { IReport } from '@store/modules/reports/interfaces/IReport';

export const ReportsDB = {
  table: {
    'signalr-actions': [
      EnReportNotification.COMPLETED,
      EnReportNotification.FAILED,
    ],
    columns: [
      new TableColumn({
        columnDef: 'type',
        header: 'Report type',
        cell: (r: IReport) => EnReportType[r.type],
        filter: true,
        filterOption: new TableFilterOption('type', {
          controlType: 'select',
          options: [
            new SelectOption(EnReportType[0], EnReportType.Transactions),
            new SelectOption(EnReportType[2], EnReportType.Payouts),
            new SelectOption(EnReportType[4], EnReportType['Settlement reports']),
            new SelectOption(EnReportType[5], EnReportType['Settlement statements']),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'requestTime',
        header: 'Date/time requested',
        cell: ({ requestTime }: IReport) => {
          return isValidDate(requestTime)
            ? formatDate(requestTime, EnReport.TIME_FORMAT, 'en', 'UTC')
            : 'Generation is underway';
        },
        filter: true,
        filterOption: new TableFilterOption('requestTime', {
          controlType: 'date-range',
          setCustomDateKey: true,
        }),
      }),
      new TableColumn({
        columnDef: 'completionTime',
        header: 'Date/time generated',
        cell: ({ completionTime }: IReport) => {
          return isValidDate(completionTime)
            ? formatDate(completionTime, EnReport.TIME_FORMAT, 'en', 'UTC')
            : 'Generation is underway';
        },
        filter: true,
        filterOption: new TableFilterOption('completionTime', {
          controlType: 'date-range',
          setCustomDateKey: true,
        }),
      }),
      new TableColumn({
        columnDef: 'status',
        header: 'Status',
        cell: (r: IReport) => EnReportStatus[r.status],
        filter: true,
        filterOption: new TableFilterOption('status', {
          controlType: 'select',
          options: [
            new SelectOption(EnReportStatus[1], EnReportStatus.Processing),
            new SelectOption(EnReportStatus[2], EnReportStatus.Failed),
            new SelectOption(EnReportStatus[3], EnReportStatus.Done),
          ],
        }),
      }),
      new TableColumn({
        columnDef: 'actions',
        header: 'Actions',
      }),
    ],
  },
} as const;
