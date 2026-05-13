import { Injectable } from '@angular/core';
import { ExtendsFactory } from '@noda-lib/utils/managers';
import { State } from '@noda-lib/utils/managers';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { TFilePayload } from '@core/ui/file/types/file.types';
import { AccountViewFlags } from '@page/account/states/account.view.flags';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { AccountDB } from '../db/account.db';
import { AccountViewState } from '../states/account.view.state';
import { TAccountFileJSON } from '../types/account.types';

@Injectable()
export class AccountViewService extends ExtendsFactory(
  State({
    db: AccountDB,
    state: AccountViewState,
    flags: AccountViewFlags,
  })
) {
  public changeDocumentFile(
    upload: FileUpload<TAccountFileJSON, TFilePayload<IDocument>>
  ): void {
    const documents: FileUpload<TAccountFileJSON, TFilePayload<IDocument>>[] =
      this.getState('state', 'documents');
    const {
      payload: { data: document },
    } = upload;
    const idx: number = documents.findIndex(
      ({ json }) => json.id === document.id
    );

    if (~idx) {
      const isNullishDocAndFIleValue: boolean = [
        document.url,
        upload.file,
      ].every((v) => v === null);

      if (isNullishDocAndFIleValue) {
        documents.splice(idx, 1);
      } else {
        documents[idx].file = upload.file;
        documents[idx].payload = upload.payload;
      }
    } else {
      upload.setJSON({ id: document.id });
      documents.push(upload);
    }

    this.setState('state', 'documents', documents.concat());
  }

  // TODO убрать
  public getRequestDocuments(): FileUpload<
    TAccountFileJSON,
    TFilePayload<IDocument>
  >[] {
    const documents: FileUpload<TAccountFileJSON, TFilePayload<IDocument>>[] =
      this.getState('state', 'documents');

    return documents;
  }
}
