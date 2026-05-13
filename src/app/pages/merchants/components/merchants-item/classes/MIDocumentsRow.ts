import { IDocument } from '@store/modules/documents/interfaces/IDocument';

export class MIDocumentsRow {
  constructor(public type: 'merchant' | 'admin', public document: IDocument) {}
}
