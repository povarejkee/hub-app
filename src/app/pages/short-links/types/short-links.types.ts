import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { RequestError, ServiceAction, TErrorEvent } from '@noda-lib/utils/managers';
import { IShortLinksItem } from '@store/modules/short-links/interfaces/IShortLinks';
import { TCurrency } from '@store/types/store.types';

import { ShortLinksDB } from '../db/short-links.db';

export type TShortLinkAction =
  | ServiceAction<'create-link' | 'deactivate-link', IShortLinksItem>
  | ServiceAction<'delete-link', null>
  | ServiceAction<'get-currencies', TCurrency[]>
  | ServiceAction<'get-link-details', IShortLinksItem>
  | ServiceAction<'get-link', null>;

export type TAccountActionError = RequestError<TErrorEvent<TShortLinkAction['type']>, any>;

export type TPanelContentType = 'create' | 'details';

export type TCurrencyOptionMapper = (currency: TCurrency) => SelectOption;

export type TNotifications = typeof ShortLinksDB.notifications;
