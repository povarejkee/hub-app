import { FileError } from '../classes/FileError';

export type TFile = 'csv-file' | 'document-file' | 'shop-logo';
export type TFileError = 'maxSize' | 'mime' | 'minSize';

export type TFileCheckHandler = (file: File, params: TFileCheckParams) => FileError;

export type TFileValidate = {
  isValid: boolean;
  errors: string[];
};

export type TFileSize = {
  min?: number;
  max?: number;
};

export type TFileCheckParams = {
  mime?: string[];
  min?: number;
  max?: number;
};

export type TFileDBSettings = {
  size: TFileSize;
  mime: TFileCheckParams['mime'];
};

export type TDefaultPayload<T> = { data?: T };
export type TImagePayload = {
  preview: string;
};
export type TFilePayload<T = any> = TDefaultPayload<T> & TImagePayload;
export type TPayloadType = 'img';
export type TFileUploadViewMode = 'big' | 'medium' | 'standard';
