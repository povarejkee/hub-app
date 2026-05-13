import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { TFormMode } from '@core/modules/form/types/form.types';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';
import { AccountBankSettings } from '@store/modules/account/models/AccountBankSettings.model';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

import { AccountC2BDataService } from '../../services/account-c2b.data.service';
import { C2BCurrencyFormsComponent } from '../../shared/components/c2b-currency-forms/c2b-currency-forms.component';
import {
  TCurrencySaveRequest,
  TCurrencyVerifyRequest,
} from '../../shared/components/c2b-currency-forms/types/c2b-currency-forms.types';
import { AccountC2BCurrenciesImports } from './imports/account-c2b-currencies.imports';

@Component({
    selector: 'ng-account-c2b-currencies',
    templateUrl: './account-c2b-currencies.component.html',
    styleUrls: ['./account-c2b-currencies.component.scss'],
    imports: AccountC2BCurrenciesImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountC2BCurrenciesComponent implements OnInit {
  public form: UntypedFormGroup;
  public mode: TFormMode;

  public verifyRequestCb$: TCurrencyVerifyRequest = null;
  public saveRequestCb$: TCurrencySaveRequest = null;

  @Input() public settings: IAccountBankSettings;
  @Input() public merchant: IMerchant;

  @Output('goToStart')
  private _goToStart = new EventEmitter<void>();
  @Output('goToSettings')
  private _goToSettings = new EventEmitter<void>();

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  public deactivateRef$: DeactivateDirective;
  @ViewChild('currenciesFormRef', { read: C2BCurrencyFormsComponent })
  public currencyFormRef$: C2BCurrencyFormsComponent;

  constructor(private dataService: AccountC2BDataService) {}

  ngOnInit(): void {
    this.initMode();
    this.initRequests();
  }

  private initMode(): void {
    this.mode = this.settings.state.value === EnAccountBankSettingsValue.NotSet ? 'create' : 'edit';
  }

  private initRequests(): void {
    this.verifyRequestCb$ = this.dataService.veifyC2BAccounts();
    this.saveRequestCb$ = this.dataService.saveC2BAccounts();
  }

  public get isDisabledDeactivate(): boolean {
    return !this.currencyFormRef$?.canDeactivate();
  }

  public async back(): Promise<void> {
    const isCanDeactivate: boolean = await this.deactivateRef$.canDeactivate();

    if (isCanDeactivate) {
      this.mode === 'create' ? this._goToStart.emit() : this._goToSettings.emit();
    }
  }

  public afterSave(response: IAccountBankSettings): void {
    const settings: IAccountBankSettings = new AccountBankSettings(response);

    this.dataService.emitToStream('settings$', settings);
    this._goToSettings.emit();
  }
}
