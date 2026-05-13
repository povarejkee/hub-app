import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ListOption } from '@core/classes/ListOption';
import { ValueFormatter } from '@core/classes/ValueFormatter';
import {
  pickControlErrors,
  pickControlsErrorsFromArray,
} from '@core/managers/helpers/pick-controll-error.helper';
import { RadioOption } from '@core/modules/form/classes/RadioOption';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { DisabledFormStatus } from '@core/modules/form/decorators/decorators';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ICurrencyC2BFormControl, TCurrencyC2BForm } from '@core/types/currency-form.types';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Cache, Initialize } from '@noda-lib/utils/decorators';
import { isEqual } from '@noda-lib/utils/handlers';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { clearSortCodeValidationError } from '@page/account/components/account-c2b/shared/handlers/c2b.shared.handlers';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBank,
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { AccountBank } from '@store/modules/account/models/AccountBank.model';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantBankAccountC2BPutBody } from '@store/modules/merchants/interfaces/IMerchantBankAccountC2bPutBody';
import { TCurrency } from '@store/types/store.types';
import { map, Observable, ReplaySubject } from 'rxjs';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { EnAccept, EnMerchantsItemC2B } from '../../enums/merchants-item-c2b.enums';
import { MerchantsItemC2BDataService } from '../../services/merchants-item-c2b.data.service';
import { MerchantsItemC2BViewService } from '../../services/merchants-item-c2b.view.service';
import { MerchantsItemC2BDataFlags } from '../../states/merchants-item-c2b.data.flags';
import {
  TMerchantsItemC2BAcceptValue,
  TMerchantsItemC2BDataAction,
  TMerchantsItemC2BFormMode,
} from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BSettlementsImports } from './imports/merchants-item-c2b-settlements.imports';

@UntilDestroy()
@Component({
  selector: 'ng-merchants-item-c2b-settlements',
  templateUrl: './merchants-item-c2b-settlements.component.html',
  styleUrls: ['./merchants-item-c2b-settlements.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  exportAs: 'settlementsFormRef',
  imports: MerchantsItemC2BSettlementsImports,
})
export class MerchantsItemC2BSettlementsComponent
  implements OnInit, OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  public form: UntypedFormGroup;

  public acceptRadioOptions: RadioOption<TMerchantsItemC2BAcceptValue>[] =
    this.viewService.getDataFromDB(['settlements', 'accept-radio-options']);
  public currencyOptions: SelectOption[] = getDataFromDB(SharedDB, ['select-options', 'currency']);

  public dataFlags: MerchantsItemC2BDataFlags = this.dataService.getFullState('flags');

  private readonly currencyFormsOptions: TCurrencyC2BForm = this.viewService.getDataFromDB([
    'currency-forms-options',
  ]);
  private readonly _formFields$: ReplaySubject<
    ListOption<null, ICurrencyC2BFormControl, string>[]
  > = new ReplaySubject(1);
  public readonly formFields$: Observable<ListOption<null, ICurrencyC2BFormControl, string>[]> =
    this._formFields$.asObservable();

  @DisabledFormStatus() public disabled: boolean;

  @Input('settings') public settings: IAccountBankSettings;
  @Input('mode') public mode: TMerchantsItemC2BFormMode;

  @Output('cancel')
  private _cancel: EventEmitter<void> = new EventEmitter<void>();
  @Output('afterRequest')
  private _afterRequest: EventEmitter<void> = new EventEmitter<void>();

  constructor(
    private fb: UntypedFormBuilder,
    private cdr: ChangeDetectorRef,
    private merchantsItemDataService: MerchantsItemDataService,
    private viewService: MerchantsItemC2BViewService,
    private dataService: MerchantsItemC2BDataService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMerchantsItemC2BDataAction) => {
        switch (action.type) {
          case 'save-merchant': {
            this.afterRequest('edit');
            break;
          }
          case 'save-noda-account': {
            this.afterRequest('edit');
            break;
          }
          case 'use-noda-account': {
            this.afterRequest('use-noda');
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ error, type }) => {
        switch (type) {
          case 'error-save-merchant': {
            this.afterSaveMerchantError(error);
            break;
          }
          case 'error-save-noda-account': {
            this.afterSaveNodaAccount();
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Cache()
  private pickFormControlErrors(
    asyncControls: string[] | string,
    formControlName: string,
  ): Observable<string[]> {
    return pickControlErrors(this.dataService, asyncControls).pipe(
      map((errors: string[]) => clearSortCodeValidationError(errors, formControlName)),
    );
  }

  @Cache()
  private pickControlsErrorsFromArray(
    asyncControls: string[],
    formControlName: string,
  ): Observable<string[]> {
    return pickControlsErrorsFromArray(this.dataService, asyncControls, 'accounts', 0).pipe(
      map((errors: string[]) => clearSortCodeValidationError(errors, formControlName)),
    );
  }

  public pickControlsErrors(
    asyncValidation: boolean,
    asyncControls: string[],
    formControlName: string = '',
  ): Observable<string[]> {
    if (!asyncValidation) {
      return null;
    }

    if (this.isMerchant) {
      return this.pickControlsErrorsFromArray(asyncControls, formControlName);
    }

    return this.pickFormControlErrors(asyncControls, formControlName);
  }

  ngOnInit(): void {
    this.initForm();
    this.changeCurrency();
  }

  private initForm(): void {
    const acceptValue: TMerchantsItemC2BAcceptValue = this.getAcceptingValue(this.settings.state);

    this.form = this.fb.group({
      accept: [acceptValue],
      currency: [null],
      account: this.fb.group({
        currency: [null],
        beneficiaryName: [null],
        iban: [null],
        sortCode: [null],
        routingNumber: [null],
        bankInstitutionNumber: [null],
        transitNumber: [null],
        accountNumber: [null],
        taxId: [null],
        accountName: [null],
      }),
    });

    this.initAccountFormValue(acceptValue);
  }

  private initAccountFormValue(type: TMerchantsItemC2BAcceptValue): void {
    const { value } = this.settings.state;

    switch (value) {
      case EnAccountBankSettingsValue.NotSet: {
        this.form.patchValue({ currency: EnMerchantsItemC2B.DEFAULT_CURRENCY });
        break;
      }
      default: {
        this.updateAccountValueByAcceptType(type);
      }
    }
  }

  private getAcceptingValue({ value }: IAccountBankSettingsState): TMerchantsItemC2BAcceptValue {
    const isMerchant: boolean = isEqual(value, EnAccountBankSettingsValue.C2BSetByNoda);

    return isMerchant ? 'merchant' : 'noda';
  }

  public changeCurrency(currency?: TCurrency): void {
    if (currency) {
      this._formFields$.next(this.currencyFormsOptions[currency]);
    } else {
      this._formFields$.next(this.currencyFormsOptions[this.selectedCurrency]);
    }
  }

  private get selectedCurrency(): TCurrency {
    return this.accountForm.get('currency').value;
  }

  public get accountForm(): UntypedFormGroup {
    return this.form.get('account') as UntypedFormGroup;
  }

  public get loading(): boolean {
    const { isLoadingUseNodaAccount, isLoadingSaveNodaAccount, isLoadingSaveMerchant } =
      this.dataFlags;

    return [
      isLoadingUseNodaAccount,
      isLoadingSaveNodaAccount,
      isLoadingSaveMerchant,
    ].includes(true);
  }

  public get isDisabledSaveBtn(): boolean {
    switch (this.mode) {
      case 'create':
      case 'help-request': {
        return this.form.invalid;
      }
      default: {
        return this.disabled;
      }
    }
  }

  public get isShowCurrency(): boolean {
    const acceptValue: TMerchantsItemC2BAcceptValue = this.form.get('accept').value;
    const isExistAccount: boolean = Boolean(this.settings.state.account);
    const isCreateModeAndNoda: boolean = acceptValue === 'noda' && !isExistAccount;

    return isCreateModeAndNoda;
  }

  public get isShowAccount(): boolean {
    return !this.isShowCurrency;
  }

  public get isMerchant(): boolean {
    return isEqual(this.form.get('accept').value, EnAccept.MERCHANT);
  }

  private transformToFormValue(account: IAccountBank): IAccountBank {
    return account ?? new AccountBank();
  }

  private getAccountValueByAcceptType(type: TMerchantsItemC2BAcceptValue): Partial<IAccountBank> {
    const { value, account, accounts } = this.settings.state;

    switch (type) {
      case 'merchant': {
        const isMerchantMode: boolean = value === EnAccountBankSettingsValue.C2BSetByNoda;
        const candidate: IAccountBank = isMerchantMode ? accounts?.[0] : null;

        return this.transformToFormValue(candidate);
      }
      case 'noda': {
        return this.transformToFormValue(account);
      }
    }
  }

  public updateAccountValueByAcceptType(type: TMerchantsItemC2BAcceptValue): void {
    const accountFormValue = this.getAccountValueByAcceptType(type);

    this.accountForm.patchValue(accountFormValue);
    this.accountForm.updateValueAndValidity();
  }

  public changeAcceptType(value: TMerchantsItemC2BAcceptValue): void {
    if (this.isShowCurrency) {
      this.form.patchValue({ currency: EnMerchantsItemC2B.DEFAULT_CURRENCY });
    } else {
      this.updateAccountValueByAcceptType(value);
    }
  }

  public cancel(): void {
    this._cancel.emit();
  }

  public save(): void {
    const {
      value: { accept, currency, account },
    } = this.form;
    const { id: merchantId }: IMerchant = this.merchantsItemDataService.getStreamValue('merchant$');

    if (account.iban) {
      account.iban = ValueFormatter.iban(account.iban);
    }

    switch (accept as TMerchantsItemC2BAcceptValue) {
      case 'merchant': {
        const body: IMerchantBankAccountC2BPutBody = {
          accounts: [account],
          createdByNoda: true,
        };
        this.dataService.saveMerchant(merchantId, body);
        break;
      }
      case 'noda': {
        this.isShowCurrency
          ? this.dataService.useNodaAccount(merchantId, { currency })
          : this.dataService.saveNodaAccount(merchantId, account);
        // this.dataService.useNodaAccount(merchantId, { currency: 'EUR' });
        break;
      }
    }
  }

  private afterRequest(type: 'edit' | 'use-noda'): void {
    const message: string = this.viewService.getDataFromDB([
      'settlements',
      'alert-messages',
      type,
    ]);

    this.alerts.open(message);
    this.form.markAsPristine();
    this._afterRequest.emit();
  }

  private afterSaveMerchantError(e: HttpErrorResponse): void {
    this.dataService.setState('flags', 'isLoadingSaveMerchant', false);
  }

  private afterSaveNodaAccount(): void {
    this.dataService.setState('flags', 'isLoadingSaveNodaAccount', false);
  }

  public canDeactivate(): boolean {
    return this.form.pristine;
  }
}
