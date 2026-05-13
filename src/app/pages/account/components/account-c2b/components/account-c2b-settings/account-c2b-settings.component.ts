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
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBank,
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { TCurrency } from '@store/types/store.types';

import { AccountC2BNotification } from '../../models/AccountC2BNotification.model';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { TCurrencyFormsMap } from '../../shared/components/c2b-currency-forms/types/c2b-currency-forms.types';
import { C2BSharedDB } from '../../shared/db/c2b.shared.db';
import { C2BSettingsOptionsPart } from '../../shared/models/C2BSettingsOptionsPart.model';
import {
  TC2BFieldParsersMap,
  TC2BSettingsFields,
  TC2BSettingsOption,
} from '../../shared/types/c2b.shared.types';
import {
  TAccountC2BNotificationsMap,
  TAccountC2BSettingsMode,
} from '../../types/account-c2b.types';
import { AccountC2BSettingsImports } from './imports/account-c2b-settings.imports';

@Component({
    selector: 'ng-account-c2b-settings',
    templateUrl: './account-c2b-settings.component.html',
    styleUrls: ['./account-c2b-settings.component.scss'],
    imports: AccountC2BSettingsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountC2BSettingsComponent implements OnInit {
  public mode: TAccountC2BSettingsMode;
  public notification: AccountC2BNotification;
  public settingsParts: C2BSettingsOptionsPart[];

  @Input('settings') public settings: IAccountBankSettings;
  @Output('changeSettings')
  private _changeSettings = new EventEmitter<void>();
  @Output('editC2B')
  private _editC2B = new EventEmitter<void>();
  @Output('editSettlement')
  private _editSettlement = new EventEmitter<void>();

  constructor(private viewService: AccountC2BViewService) {}

  ngOnInit(): void {
    this.initMode();
    this.initNotification(this.mode);
    this.initSettingsParts();
  }

  private initMode(): void {
    switch (this.settings.state.value) {
      case EnAccountBankSettingsValue.C2BSetByMerchant: {
        this.mode = 'currencies';
        break;
      }
      case EnAccountBankSettingsValue.C2BSetByNoda: {
        this.mode = 'merchant';
        break;
      }
      default: {
        this.mode = 'noda';
      }
    }
  }

  private initNotification(mode: TAccountC2BSettingsMode): void {
    if (mode === 'merchant') {
      const notificationsMap: TAccountC2BNotificationsMap = this.viewService.getDataFromDB([
        'notification',
        'items-map',
      ]);

      this.notification = notificationsMap.accepted;
    }
  }

  @Cache()
  public getHeaderStatusByMode(mode: TAccountC2BSettingsMode): TStatus {
    switch (mode) {
      case 'merchant': {
        return null;
      }
      default: {
        return 'success';
      }
    }
  }

  private initSettingsParts(): void {
    const acceptingPart: C2BSettingsOptionsPart = this.getAcceptingPartByMode(this.mode);
    const accountsPart: C2BSettingsOptionsPart = this.initAccountsPart();

    this.settingsParts = [acceptingPart, accountsPart].filter(Boolean);
  }

  private getAcceptingPartByMode(mode: TAccountC2BSettingsMode): C2BSettingsOptionsPart {
    switch (mode) {
      case 'currencies': {
        return null;
      }
      default: {
        return this.createAcceptingPart();
      }
    }
  }

  private createAcceptingPart(): C2BSettingsOptionsPart {
    const fields: string[] = getDataFromDB(C2BSharedDB, ['settings', 'accepting-fields']);
    const parsers: TC2BFieldParsersMap<IAccountBankSettingsState> = getDataFromDB(C2BSharedDB, [
      'settings',
      'shared-parsers',
    ]);

    const options: TC2BSettingsOption[] = fields.map(field => parsers[field](this.settings.state));

    return new C2BSettingsOptionsPart(null, [options]);
  }

  private initAccountsPart(): C2BSettingsOptionsPart {
    const accounts: IAccountBank[] = this.getAccountsByMode(this.mode);
    const fieldsMap: TC2BSettingsFields = this.getFieldsMap();
    const parsers: TC2BFieldParsersMap<IAccountBank> = getDataFromDB(C2BSharedDB, [
      'settings',
      'currencies-parsers',
    ]);

    const title: string = this.getAccountsPartTitleByMode(this.mode);
    const accountsOptions: Array<TC2BSettingsOption[]> = accounts.reduce(
      (accum: TC2BSettingsOption[][], account: IAccountBank) => {
        const fields: Array<string> = fieldsMap[account.currency];

        const options: TC2BSettingsOption[] = fields?.map(field => parsers[field](account));

        accum.push(options);

        return accum;
      },
      [],
    );

    return new C2BSettingsOptionsPart(title, accountsOptions);
  }

  private getAccountsPartTitleByMode(mode: TAccountC2BSettingsMode): string {
    switch (mode) {
      case 'noda': {
        return 'Regular Settlements will be settled to:';
      }
      default: {
        return 'C2B payments will be paid to:';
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

  private getAccountsByMode(mode: TAccountC2BSettingsMode): IAccountBank[] {
    const { account, accounts } = this.settings.state;
    switch (mode) {
      case 'noda': {
        return [account];
      }
      case 'merchant': {
        return accounts.slice(0, 1);
      }
      case 'currencies': {
        return accounts;
      }
    }
  }

  @Cache()
  public getActionTextByMode(mode: TAccountC2BSettingsMode): string {
    switch (mode) {
      case 'currencies': {
        return 'Change C2B Account Preferences';
      }
      case 'noda': {
        return 'Change the regular settlement account';
      }
      default:
        return null;
    }
  }

  public edit(): void {
    switch (this.mode) {
      case 'currencies': {
        this._editC2B.emit();
        break;
      }
      case 'noda': {
        this._editSettlement.emit();
        break;
      }
    }
  }

  public changeSettings(): void {
    this._changeSettings.emit();
  }
}
