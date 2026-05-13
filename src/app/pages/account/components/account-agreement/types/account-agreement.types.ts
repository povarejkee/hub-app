import { ServiceAction } from '@noda-lib/utils/managers';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';

export type TAccountDocumentsAgreementAction = ServiceAction<'send-document', IDocument>;
