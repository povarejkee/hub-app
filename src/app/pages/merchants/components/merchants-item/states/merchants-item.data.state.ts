import { TDocumentForm } from '@page/merchants/components/merchants-item/types/merchants-item.types';

export class MerchantsItemDataState {
  public removedDocumentIds: string[] = [];
  public acceptDocumentIds: string[] = [];
  public declineDocumentIds: string[] = [];
  public setDocumentStatusIds: string[] = [];
  public uploadedDocument: TDocumentForm = null;
  public declinedDocument: TDocumentForm = null;
  public editedDocument: TDocumentForm = null;
}
