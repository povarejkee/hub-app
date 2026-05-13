import { TDownload } from '@core/ui/download/types/download.types';

export interface IDocumentFormConfig {
  url: string;
  downloadType: TDownload;
  fileName: string;
  isDownloadDisabled: boolean;
}
