export enum EnDocumentsFormStatus {
  None = 1,
  Ready = 2,
  Signed = 3,
  Rejected = 4,
}

export enum EnDocumentFormStatusType {
  'default' = EnDocumentsFormStatus['None'],
  'warning' = EnDocumentsFormStatus['Ready'],
  'success' = EnDocumentsFormStatus['Signed'],
}
