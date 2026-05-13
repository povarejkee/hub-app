import { TDownload } from '@core/ui/download/types/download.types';
import { IFileUploadPayload } from '@core/ui/file/interfaces/IFileUploadPayload';

import { IDocumentFormConfig } from '../interfaces/IDocumentFormConfig';
import { ISignedDocumentConfig } from '../interfaces/ISignedDocumentConfig';

export class ConfigFactory {
  public static createDocumentFormConfig(
    url: string,
    fileName: string,
    downloadType: TDownload,
    isDownloadDisabled: boolean,
  ): IDocumentFormConfig {
    return {
      url,
      fileName,
      downloadType,
      isDownloadDisabled,
    };
  }

  public static createSignedDocumentConfig(
    payloadData: IFileUploadPayload,
    url: string,
    loading: boolean,
  ): ISignedDocumentConfig {
    return {
      payloadData,
      url,
      loading,
    };
  }
}
