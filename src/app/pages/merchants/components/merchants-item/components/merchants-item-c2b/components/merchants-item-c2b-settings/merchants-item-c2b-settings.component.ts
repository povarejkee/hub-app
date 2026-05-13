import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { TStatus } from '@core/types/state.types';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Cache } from '@noda-lib/utils/decorators';
import { TCurrencyFormsMap } from '@page/account/components/account-c2b/shared/components/c2b-currency-forms/types/c2b-currency-forms.types';
import { C2BSharedDB } from '@page/account/components/account-c2b/shared/db/c2b.shared.db';
import {
  getBankAccountsByValue,
  isNodaBankAccount,
} from '@page/account/components/account-c2b/shared/handlers/c2b.shared.handlers';
import { C2BSettingsOptionsPart } from '@page/account/components/account-c2b/shared/models/C2BSettingsOptionsPart.model';
import {
  TC2BFieldParsersMap,
  TC2BSettingsFields,
  TC2BSettingsOption,
} from '@page/account/components/account-c2b/shared/types/c2b.shared.types';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBank,
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { TCurrency } from '@store/types/store.types';

import { MerchantsItemC2BViewService } from '../../services/merchants-item-c2b.view.service';
import { TMerchantsItemC2BNotification } from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BSettingsImports } from './imports/merchants-item-c2b-settings.imports';

@Component({
    selector: 'ng-merchants-item-c2b-settings',
    templateUrl: './merchants-item-c2b-settings.component.html',
    styleUrls: ['./merchants-item-c2b-settings.component.scss'],
    imports: MerchantsItemC2BSettingsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemC2BSettingsComponent implements OnInit {
  public notification: TMerchantsItemC2BNotification;
  public settingsParts: C2BSettingsOptionsPart[];

  @Input() public settings: IAccountBankSettings;

  @Output('edit') private _edit = new EventEmitter<void>();

  constructor(private viewService: MerchantsItemC2BViewService) {}

  ngOnInit(): void {
    this.initSettingsParts();
  }

  private initSettingsParts(): void {
    const acceptingPart: C2BSettingsOptionsPart = this.initAcceptingPart();
    const accountsPart: C2BSettingsOptionsPart = this.initAccountsPart();

    this.settingsParts = [acceptingPart, accountsPart];
  }

  private initAcceptingPart(): C2BSettingsOptionsPart {
    const fields: string[] = getDataFromDB(C2BSharedDB, ['settings', 'accepting-fields']);
    const parsers: TC2BFieldParsersMap<IAccountBankSettingsState> = this.viewService.getDataFromDB([
      'settings',
      'shared-parsers',
    ]);

    const options: TC2BSettingsOption[] = fields.map(field => parsers[field](this.settings.state));

    return new C2BSettingsOptionsPart(null, [options]);
  }

  private initAccountsPart(): C2BSettingsOptionsPart {
    const fieldsMap: TC2BSettingsFields = this.getFieldsMap();
    const parsers: TC2BFieldParsersMap<IAccountBank> = getDataFromDB(C2BSharedDB, [
      'settings',
      'currencies-parsers',
    ]);
    const accounts: IAccountBank[] = getBankAccountsByValue(this.settings);
    const accountsOptions: Array<TC2BSettingsOption[]> = accounts.reduce(
      (accum: TC2BSettingsOption[][], account: IAccountBank) => {
        const fields: Array<string> = fieldsMap[account.currency];
        const options: TC2BSettingsOption[] = fields.map(field => parsers[field](account));

        accum.push(options);

        return accum;
      },
      [],
    );
    const partTitle: string = this.getAccountsPartTitle(this.settings.state);

    return new C2BSettingsOptionsPart(partTitle, accountsOptions);
  }

  private getAccountsPartTitle({ value }: IAccountBankSettingsState): string {
    return isNodaBankAccount(value)
      ? 'Regular Settlements will be settled to:'
      : 'C2B payments will be paid to:';
  }

  @Cache()
  public getHeaderStatus(value: EnAccountBankSettingsValue): TStatus {
    switch (value) {
      case EnAccountBankSettingsValue.SettlementRequested: {
        return 'warning';
      }
      default: {
        return 'success';
      }
    }
  }

  private getFieldsMap(): TC2BSettingsFields {
    const formsMap: TCurrencyFormsMap = getDataFromDB(C2BSharedDB, [
      'currency-forms',
      'options',
    ]);
    const fieldsMap: TC2BSettingsFields = {} as TC2BSettingsFields;

    for (const currency in formsMap) {
      const controlIds: string[] = formsMap[currency as TCurrency].params.controls.map(
        control => control.id,
      );

      fieldsMap[currency as TCurrency] = ['currency', ...controlIds];
    }

    return fieldsMap;
  }

  public edit(): void {
    this._edit.emit();
  }
}
