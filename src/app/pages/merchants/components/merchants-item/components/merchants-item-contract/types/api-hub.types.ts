import { UrlOptions } from '@noda-lib/utils/http';
import { TContractHistoryQuery } from '@page/merchants/components/merchants-item/components/merchants-item-contract/types/contract-history.types';

type TContractParams = { merchantId: string };
export type TContractUrlOpts = UrlOptions<TContractParams>;

export type TGetHistoryContractUrlOpts = UrlOptions<TContractParams, TContractHistoryQuery>;
