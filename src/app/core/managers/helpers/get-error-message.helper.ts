import {
  GeneralErrorMessagesDB,
  TGeneralErrorMessagesDB,
} from '@core/modules/form/db/general-error-messages.db';

export function getErrorMessageFromDB(
  errorKey: TGeneralErrorMessagesDB & `${string}Pattern`,
): string {
  return GeneralErrorMessagesDB[errorKey];
}
