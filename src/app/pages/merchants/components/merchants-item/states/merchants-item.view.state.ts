import { TDocumentForm, TMerchantsDocumentsModal } from '../types/merchants-item.types';

export class MerchantsItemViewState {
  public showModalType: TMerchantsDocumentsModal = null;
  public declineModal: TDocumentForm = null;
  public editModal: TDocumentForm = null;
}
