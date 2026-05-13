import { TApplicationStatus } from '@core/types/application.types';

import { IApplicationFile } from './IApplicationFile';

export interface IApplication {
  file: IApplicationFile;
  juroUrl: string;
  rejectReason: string;
  status: TApplicationStatus;
}
