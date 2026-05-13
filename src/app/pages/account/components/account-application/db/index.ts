import { IApplication } from '@core/interfaces/IApplication';
import { TApplicationStatus } from '@core/types/application.types';
import { TableColumnV2 } from '@core/ui/table-v2/classes/TableColumnV2';

export const AccountApplicationDB = {
  table: {
    columns: [
      new TableColumnV2({
        prop: 'name',
        name: 'Name',
        cell: (_: IApplication): string => 'Application',
        width: 258,
      }),
      new TableColumnV2({
        prop: 'status',
        name: 'Status',
        cell: ({ status }: IApplication): TApplicationStatus => status,
        minWidth: 258,
        maxWidth: 258,
      }),
      new TableColumnV2({
        prop: 'file',
        name: '',
        cell: ({ file, juroUrl }: IApplication) => ({
          file,
          juroUrl,
        }),
        minWidth: 258,
        maxWidth: 258,
      }),
    ],
    emptyMessage: {
      message: 'Nothing here yet',
    },
  },
};
