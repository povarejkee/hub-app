import { SelectOption } from "@core/modules/form/classes/SelectOption";
import {
  IMerchantSearch
} from "@store/modules/merchants/interfaces/IMerchantSearch";
import { IRefillsAndNettingsChannel } from "@store/modules/settlement/interfaces/IRefillsAndNettingsChannel";

export class SettlementRefillsAndNettingsDataState {
  public selectedMerchantOption: SelectOption<IMerchantSearch> = null;
  public selectedChannelOption: SelectOption<IRefillsAndNettingsChannel> = null;
  public nettingMerchantCurrencyOptions: SelectOption[] = null;
}
