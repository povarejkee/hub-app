import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  ViewChildren,
} from '@angular/core';
import {
  AbstractControl,
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormGroup,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ListOption } from '@core/classes/ListOption';
import { ValueFormatter } from '@core/classes/ValueFormatter';
import { pickControlsErrorsFromArray } from '@core/managers/helpers/pick-controll-error.helper';
import { FormValidator } from '@core/modules/form/classes/FormValidator';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { DisabledFormStatus } from '@core/modules/form/decorators/decorators';
import { NSFormPattern } from '@core/modules/form/namespaces/form.namespaces';
import { TFormMode } from '@core/modules/form/types/form.types';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { assign, deepCopy, isNotNullish } from '@noda-lib/utils/handlers';
import { ISimple } from '@noda-lib/utils/interfaces';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import {
  IAccountBank,
  IAccountBankSettings,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { IAccountBankVerify } from '@store/modules/account/interfaces/IAccountBankVerify';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { TCurrency } from '@store/types/store.types';
import { Observable } from 'rxjs';

import { TC2BFormControlName } from '../../types/c2b.shared.types';
import { C2BCurrencyFormComponent } from '../c2b-currency-form/c2b-currency-form.component';
import { C2BCurrencyFormsImports } from './imports/c2b-currency-forms.imports';
import { C2BCurrencyFormsProviders } from './providers/c2b-currency-forms.providers';
import { C2BCurrencyFormDataService } from './services/c2b-currency-forms.data.service';
import { C2BCurrencyFormsViewService } from './services/c2b-currency-forms.view.service';
import { C2BCurrencyFormsDataFlags } from './states/c2b-currency-forms.data.flags';
import { C2BCurrencyFormsViewState } from './states/c2b-currency-forms.view.state';
import {
  TC2BCurrencyFormOption,
  TC2BCurrencyFormOptionMessage,
  TC2BCurrencyFormsDataAction,
  TC2BCurrencyFormsStage,
  TCurrencyFormsMap,
  TCurrencySaveRequest,
  TCurrencyVerifyRequest,
} from './types/c2b-currency-forms.types';

@UntilDestroy()
@Component({
  selector: 'ng-c2b-currency-forms',
  templateUrl: './c2b-currency-forms.component.html',
  styleUrls: ['./c2b-currency-forms.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: C2BCurrencyFormsProviders,
  exportAs: 'currencyFormRef',
  imports: C2BCurrencyFormsImports,
})
export class C2BCurrencyFormsComponent
  implements OnInit, OnInitActionsListener, OnInitErrorsListener, OnDestroy
{
  public form: UntypedFormGroup;
  public formsSettings: TC2BCurrencyFormOption[] = [];

  private previousSelectedCurrencies: TCurrency[];

  public readonly formsMap: TCurrencyFormsMap = this.viewService.getDataFromDB([
    'currency-forms',
    'options',
  ]);
  public readonly currencies: SelectOption[] = this.viewService.getDataFromDB([
    'currency-forms',
    'currencies',
  ]);

  public dataFlags: C2BCurrencyFormsDataFlags = this.dataService.getFullState('flags');
  public viewState: C2BCurrencyFormsViewState = this.viewService.getFullState('state');

  @DisabledFormStatus('form') public disabled: boolean;

  @Input() private mode: TFormMode = 'create';
  @Input() private settings: IAccountBankSettings;
  @Input() public merchant: IMerchant;
  @Input()
  public verifyRequestCb$: TCurrencyVerifyRequest = null;
  @Input()
  public saveRequestCb$: TCurrencySaveRequest = null;

  @Output('cancel')
  private _cancel: EventEmitter<void> = new EventEmitter<void>();
  @Output('afterSave')
  private _afterSave: EventEmitter<IAccountBankSettings> = new EventEmitter<IAccountBankSettings>();

  @ViewChildren('currencyFormRef', { read: C2BCurrencyFormComponent })
  private $currencyForms: QueryList<C2BCurrencyFormComponent>;

  constructor(
    private cdr: ChangeDetectorRef,
    private fb: UntypedFormBuilder,
    private dataService: C2BCurrencyFormDataService,
    private viewService: C2BCurrencyFormsViewService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TC2BCurrencyFormsDataAction) => {
        switch (action.type) {
          case 'verify': {
            this.afterVerify(action.payload);
            break;
          }

          case 'save': {
            this.afterSave(action.payload);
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
      .subscribe(e => {
        switch (e.type) {
          case 'error-verify': {
            this.afterVerifyError(e.error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  public pickControlsErrorsFromArray(
    formControlNames: string[],
    index: number,
  ): Observable<string[]> {
    return pickControlsErrorsFromArray(this.dataService, formControlNames, 'accounts', index, true);
  }

  ngOnInit(): void {
    this.initForm();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
    this.viewService.destroy();
  }

  private initForm(): void {
    this.form = this.fb.group({
      currencies: [null],
      accounts: this.fb.array([]),
      approve: this.fb.array([]),
    });

    this.initSliders();
    this.initCurrencyForms();
  }

  private initSliders(): void {
    const selectedCurrencies: TCurrency[] = this.currencies.reduce<TCurrency[]>(
      (acc, { value }) => {
        const account: IAccountBank = this.settings.state.accounts?.find(
          ({ currency }) => currency === value,
        );
        const selectedCurrency = account?.currency;

        if (selectedCurrency) {
          acc.push(selectedCurrency);
        }

        return acc;
      },
      [],
    );

    this.previousSelectedCurrencies = selectedCurrencies;
    this.currenciesControl.setValue(selectedCurrencies);
    this.currenciesControl.updateValueAndValidity();
  }

  private initCurrencyForms(): void {
    this.settings.state.accounts?.forEach((account: IAccountBank) => {
      const { currency } = account;

      this.addCurrencyForm(currency, account, 'after');
    });
  }

  public get loading(): boolean {
    return this.dataFlags.isLoading;
  }

  public get isShowCancel(): boolean {
    return this.mode === 'edit' || this.viewState.stage === 'approve';
  }

  public get currenciesControl(): AbstractControl {
    return this.form.get('currencies');
  }

  public get accountsControl(): UntypedFormArray {
    return this.form.get('accounts') as UntypedFormArray;
  }

  public get isEmptyAccounts(): boolean {
    return !Boolean(this.accountsControl.controls.length);
  }

  public getSettingsByCurrency(currency: TCurrency): TC2BCurrencyFormOption {
    return this.formsSettings.find(s => s.id === currency);
  }

  public getFormByCurrency(currency: TCurrency): C2BCurrencyFormComponent {
    return this.$currencyForms.find(c => c.formSettings.id === currency);
  }

  private getValidatorsByControlName(controlName: TC2BFormControlName): ValidatorFn[] {
    switch (controlName) {
      case 'sortCode': {
        return [
          Validators.required,
          FormValidator.pattern(NSFormPattern.get('sort-code'), 'sortCodePattern'),
        ];
      }
      case 'routingNumber': {
        return [
          Validators.required,
          FormValidator.pattern(NSFormPattern.get('routing-number'), 'routingNumberPattern'),
        ];
      }
      default: {
        return [Validators.required];
      }
    }
  }

  private makeControls(controls: TC2BCurrencyFormOption['params']['controls']): ISimple {
    return controls.reduce((accum, { id: controlName }) => {
      const validators: ValidatorFn[] = this.getValidatorsByControlName(controlName);
      (accum as any)[controlName] = [null, validators];

      return accum;
    }, {});
  }

  private addCurrencyForm(
    currency: TCurrency,
    account: IAccountBank = null,
    to: 'after' | 'before' = 'before',
  ): void {
    const formSettings: TC2BCurrencyFormOption = deepCopy(this.formsMap[currency]);
    const controlMap = this.makeControls(formSettings.params.controls);
    const currencyGroup: UntypedFormGroup = this.fb.group(
      assign(controlMap, { currency: [currency] }),
    );

    if (isNotNullish(account)) {
      currencyGroup.patchValue(account);
    }

    this.formsSettings.push(formSettings);
    to === 'before'
      ? this.accountsControl.insert(0, currencyGroup)
      : this.accountsControl.push(currencyGroup);

    this.form.updateValueAndValidity();
  }

  private removeCurrencyForm(currency: TCurrency): void {
    const index: number = this.accountsControl.value.findIndex(
      (account: IAccountBank) => account.currency === currency,
    );

    this.accountsControl.removeAt(index);
    this.accountsControl.updateValueAndValidity();
    this.form.updateValueAndValidity();
    this.formsSettings = this.formsSettings.filter(s => s.id !== currency);
  }

  private decorateToModelValueByCurrency = (account: IAccountBank): IAccountBank => {
    if (account.iban) {
      account.iban = ValueFormatter.iban(account.iban);
    }

    return account;
  };

  public changeSlider(value: TCurrency[]): void {
    const isAdd: boolean = this.previousSelectedCurrencies.length < value.length;

    if (isAdd) {
      const addedCurrency: TCurrency = value.find(
        currency => !this.previousSelectedCurrencies.includes(currency),
      );

      this.addCurrencyForm(addedCurrency);
    } else {
      const removedCurrency: TCurrency = this.previousSelectedCurrencies.find(
        currency => !value.includes(currency),
      );

      this.removeCurrencyForm(removedCurrency);
    }

    this.previousSelectedCurrencies = value;
  }

  private resetApprove(): void {
    this.viewService.setState('state', 'stage', 'verify');
    this.$currencyForms.forEach(($form: C2BCurrencyFormComponent) => $form.resetMessages());
  }

  public cancel(): void {
    switch (this.viewState.stage) {
      case 'approve': {
        this.resetApprove();
        break;
      }
      default: {
        this._cancel.emit();
      }
    }
  }

  public next(): void {
    const accounts: IAccountBank[] = this.form.value.accounts.map(
      this.decorateToModelValueByCurrency,
    );
    const stage: TC2BCurrencyFormsStage = this.viewService.getState('state', 'stage');

    switch (stage) {
      case 'verify': {
        this.dataService.verify(accounts, this.verifyRequestCb$);
        break;
      }
      case 'approve':
      case 'save': {
        this.dataService.save(accounts, this.saveRequestCb$);
        break;
      }
    }
  }

  private afterVerify(warningMessages: IAccountBankVerify[]): void {
    if (warningMessages?.length) {
      this.handleVerifyWarningMessages(warningMessages);
    } else {
      this.viewService.setState('state', 'stage', 'save');
    }
  }

  private afterVerifyError(e: HttpErrorResponse): void {
    this.dataService.setState('flags', 'isLoadingVerify', false);
  }

  private handleVerifyWarningMessages(warningMessages: IAccountBankVerify[]): void {
    warningMessages.forEach(({ currency, messages }) => {
      this.addMessagesByCurrency(currency, messages);
    });
    this.viewService.setState('state', 'stage', 'approve');
  }

  private afterSave(response: IAccountBankSettings): void {
    this.form.markAsPristine();
    this._afterSave.emit(response);
  }

  public canDeactivate(): boolean {
    return this.form.pristine;
  }

  private transformToWarningMsgs(messages: string[]): TC2BCurrencyFormOptionMessage[] {
    return messages.map(title => new ListOption({ icon: 'warning', title }));
  }

  public addMessagesByCurrency(currency: TCurrency, messages: string[]): void {
    const $formComponent: C2BCurrencyFormComponent = this.getFormByCurrency(currency);

    if ($formComponent) {
      const warningMsgs: TC2BCurrencyFormOptionMessage[] = this.transformToWarningMsgs(messages);
      $formComponent.addMessages(warningMsgs);
    }

    this.cdr.detectChanges();
  }
}
