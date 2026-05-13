import { IFileUploadPayload } from '@core/ui/file/interfaces/IFileUploadPayload';

export interface ISignedDocumentConfig {
  payloadData: IFileUploadPayload;
  url: string;
  loading: boolean;
}
