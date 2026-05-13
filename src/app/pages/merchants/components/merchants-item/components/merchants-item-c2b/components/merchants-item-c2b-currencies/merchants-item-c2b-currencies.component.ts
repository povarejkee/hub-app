import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { assign } from '@noda-lib/utils/handlers';
import { C2BCurrencyFormsComponent } from '@page/account/components/account-c2b/shared/components/c2b-currency-forms/c2b-currency-forms.component';
import {
  TCurrencySaveRequest,
  TCurrencyVerifyRequest,
} from '@page/account/components/account-c2b/shared/components/c2b-currency-forms/types/c2b-currency-forms.types';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';

import { MerchantsItemC2BDataService } from '../../services/merchants-item-c2b.data.service';
import { TMerchantsItemC2BFormMode } from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BCurrenciesImports } from './imports/merchants-item-c2b-currencies.imports';

@Component({
    selector: 'ng-merchants-item-c2b-currencies',
    templateUrl: './merchants-item-c2b-currencies.component.html',
    styleUrls: ['./merchants-item-c2b-currencies.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: MerchantsItemC2BCurrenciesImports,
    exportAs: 'currenciesFormRef'
})
export class MerchantsItemC2BCurrenciesComponent implements OnInit {
  public verifyRequestCb$: TCurrencyVerifyRequest = null;
  public saveRequestCb$: TCurrencySaveRequest = null;
  public merchantValue: IMerchant = this.merchantsItemDataService.getStreamValue('merchant$');

  @Input() public settings: IAccountBankSettings;
  @Input('mode') public mode: TMerchantsItemC2BFormMode;

  @Output('cancel')
  private _cancel = new EventEmitter<void>();
  @Output('afterSave')
  private _afterSave = new EventEmitter<void>();

  @ViewChild('currencyFormRef', { read: C2BCurrencyFormsComponent })
  private currencyFormRef$: C2BCurrencyFormsComponent;

  constructor(
    private dataService: MerchantsItemC2BDataService,
    private merchantsItemDataService: MerchantsItemDataService,
  ) {}

  ngOnInit(): void {
    this.initRequests();
  }

  public get loading(): boolean {
    return this.currencyFormRef$.loading;
  }

  private initRequests(): void {
    const { id: merchantId }: IMerchant = this.merchantsItemDataService.getStreamValue('merchant$');

    this.verifyRequestCb$ = this.dataService.verifyC2BAccounts();
    this.saveRequestCb$ = this.dataService.saveC2BAccounts(merchantId);
  }

  public afterSave(response: IAccountBankSettings): void {
    const currentSettings: IAccountBankSettings = this.dataService.getStreamValue('settings$');
    const settings: IAccountBankSettings = assign(currentSettings, response);

    this.dataService.emitToStream('settings$', settings);
    this._afterSave.emit();
  }

  public cancel(): void {
    this._cancel.emit();
  }

  public canDeactivate(): boolean {
    return this.currencyFormRef$.canDeactivate();
  }
}
