import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';
import { ListOption } from '@core/classes/ListOption';
import { ValueFormatter } from '@core/classes/ValueFormatter';
import { pickControlErrors } from '@core/managers/helpers/pick-controll-error.helper';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { DisabledFormStatus } from '@core/modules/form/decorators/decorators';
import { TFormMode } from '@core/modules/form/types/form.types';
import { ICurrencyC2BFormControl, TCurrencyC2BForm } from '@core/types/currency-form.types';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind, Cache, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { EnAccountBankSettingsValue } from '@store/modules/account/enums/account.enums';
import {
  IAccountBank,
  IAccountBankSettings,
  IAccountBankSettingsState,
} from '@store/modules/account/interfaces/IAccountBankSettings';
import { TCurrency } from '@store/types/store.types';
import { map, Observable, ReplaySubject } from 'rxjs';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { AccountC2BNotification } from '../../models/AccountC2BNotification.model';
import { AccountC2BDataService } from '../../services/account-c2b.data.service';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { clearSortCodeValidationError } from '../../shared/handlers/c2b.shared.handlers';
import { AccountC2BDataFlags } from '../../states/account-c2b.data.flags';
import { TAccountC2BDataActions } from '../../types/account-c2b.types';
import { AccountC2BSettlementImports } from './imports/account-c2b-settlement.imports';

@UntilDestroy()
@Component({
  selector: 'ng-account-c2b-settlement',
  templateUrl: './account-c2b-settlement.component.html',
  styleUrls: ['./account-c2b-settlement.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: AccountC2BSettlementImports,
})
export class AccountC2BSettlementComponent
  implements OnInit, OnInitActionsListener, OnInitErrorsListener
{
  public form: UntypedFormGroup;
  public mode: TFormMode;
  public acceptedControl: UntypedFormControl;
  public currencyOptions: SelectOption[] = getDataFromDB(SharedDB, ['select-options', 'currency']);
  public notification: AccountC2BNotification = this.viewService.getDataFromDB([
    'notification',
    'items-map',
    'accepted',
  ]);
  public dataFlags: AccountC2BDataFlags = this.dataService.getFullState('flags');
  public readonly currencyExcludedFields: string[] = this.viewService.getDataFromDB([
    'currency-forms',
    'currency-excluded-fields',
  ]);
  private readonly currencyFormsOptions: TCurrencyC2BForm = this.viewService.getDataFromDB([
    'currency-forms',
    'options',
  ]);
  private readonly _formFields$: ReplaySubject<
    ListOption<null, ICurrencyC2BFormControl, string>[]
  > = new ReplaySubject(1);
  public readonly formFields$: Observable<ListOption<null, ICurrencyC2BFormControl, string>[]> =
    this._formFields$.asObservable();

  @DisabledFormStatus() public disabled: boolean;

  @Input() public settings: IAccountBankSettings;

  @Output('back')
  private _back: EventEmitter<void> = new EventEmitter<void>();
  @Output('changeSettings')
  private _changeSettings: EventEmitter<void> = new EventEmitter<void>();

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  public deactivateRef$: DeactivateDirective;

  constructor(
    private cdr: ChangeDetectorRef,
    private fb: UntypedFormBuilder,
    private dataService: AccountC2BDataService,
    private viewService: AccountC2BViewService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountC2BDataActions) => {
        switch (action.type) {
          case 'save-settlement': {
            this.afterSaveSettlement(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListeners(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ error, type }) => {
        switch (type) {
          case 'error-save-settlement': {
            this.afterSaveSettlementError(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  @Cache()
  public pickFormControlErrors(
    asyncValidation: boolean,
    asyncControls: string[] | string,
    formControlName: string,
  ): Observable<string[]> {
    if (!asyncValidation) {
      return null;
    }

    return pickControlErrors(this.dataService, asyncControls).pipe(
      map((errors: string[]) => clearSortCodeValidationError(errors, formControlName)),
    );
  }

  public initErrorsListener(): void {
    throw new Error('Method not implemented.');
  }

  ngOnInit(): void {
    this.initMode();
    this.initForm();
    this.initAcceptedControl();

    this._formFields$.next(this.currencyFormsOptions[this.selectedCurrency]);
  }

  private initMode(): void {
    this.mode =
      this.settings.state.value === EnAccountBankSettingsValue.SettlementRequested
        ? 'create'
        : 'edit';
  }

  private initForm(): void {
    this.form = this.fb.group({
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
    });

    const value: Partial<IAccountBank> = this.getSettingsAccountByMode(this.mode);

    this.form.patchValue(value);
  }

  public get loading(): boolean {
    return this.dataFlags.isLoadingSaveSettlement;
  }

  private getSettingsAccountByMode(mode: TFormMode): Partial<IAccountBank> {
    const { account }: IAccountBankSettingsState = this.settings.state;
    switch (mode) {
      case 'create': {
        return { currency: account?.currency };
      }
      case 'edit': {
        return account;
      }
    }
  }

  private initAcceptedControl(): void {
    this.acceptedControl = new UntypedFormControl({ value: 'NODA', disabled: true });
  }

  public changeCurrency(currency: TCurrency): void {
    this._formFields$.next(this.currencyFormsOptions[currency]);
  }

  public get selectedCurrency(): TCurrency {
    return this.form?.get('currency').value;
  }

  public get isDisabledDeactivate(): boolean {
    return !this.form.pristine;
  }

  public async deactivate(type: 'back' | 'change-settings'): Promise<void> {
    const isCanDeactivate: boolean = await this.deactivateRef$.canDeactivate();

    if (isCanDeactivate) {
      switch (type) {
        case 'back': {
          this.back();
          break;
        }
        case 'change-settings': {
          this.changeSettings();
          break;
        }
      }
    }
  }

  public back(): void {
    this._back.emit();
  }

  public changeSettings(): void {
    this._changeSettings.emit();
  }

  public saveSettlement(): void {
    const {
      currency,
      beneficiaryName,
      iban,
      sortCode,
      routingNumber,
      transitNumber,
      taxId,
      accountName,
      accountNumber,
      bankInstitutionNumber,
    } = this.form.value as IAccountBank;

    const account: IAccountBank = {
      currency,
      beneficiaryName,
      iban: ValueFormatter.iban(iban),
      sortCode,
      routingNumber,
      transitNumber,
      accountName,
      accountNumber,
      taxId,
      bankInstitutionNumber,
    };

    this.dataService.saveSettlement(account);
  }

  public pristine(): void {
    this.form.markAsPristine();
    this.cdr.detectChanges();
  }

  private afterSaveSettlement(settings: IAccountBankSettings): void {
    this.pristine();
    this.deactivate('back');
  }

  private afterSaveSettlementError(error: HttpErrorResponse): void {
    this.dataService.setState('flags', 'isLoadingSaveSettlement', false);
  }

  private updateValueAndValidity(controls: AbstractControl[]): void {
    controls.forEach(control => control.updateValueAndValidity());
  }
}
