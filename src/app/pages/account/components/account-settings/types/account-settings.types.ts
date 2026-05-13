import { ServiceAction } from '@noda-lib/utils/managers';
import { IWebhookSettings } from '@store/modules/account/interfaces/IWebhookSettings';

export type TAccountSettingsAction =
  | ServiceAction<'get-webhook-settings', IWebhookSettings>
  | ServiceAction<'save-webhook-settings', IWebhookSettings>;
