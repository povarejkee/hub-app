import { EnDocumentsFormStatus } from '../enums/documents.shared.enums';

export const DocumentsDB = {
  statuses: {
    warning: [
      EnDocumentsFormStatus.None,
      EnDocumentsFormStatus.Ready,
      EnDocumentsFormStatus.Rejected,
    ],
    success: [EnDocumentsFormStatus.Signed],
  },
} as const;
