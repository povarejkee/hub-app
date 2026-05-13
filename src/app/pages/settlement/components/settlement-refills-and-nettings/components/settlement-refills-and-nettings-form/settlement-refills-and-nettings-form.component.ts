import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { ListOption } from '@core/classes/ListOption';
import { pickControlErrors } from '@core/managers/helpers/pick-controll-error.helper';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ICurrencyC2BFormControl, TCurrencyC2BForm } from '@core/types/currency-form.types';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Cache, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, TSignalState } from '@noda-lib/utils/managers';
import { clearSortCodeValidationError } from '@page/account/components/account-c2b/shared/handlers/c2b.shared.handlers';
import { SettlementRefillsAndNettingsDataService } from '@page/settlement/components/settlement-refills-and-nettings/services/settlement-refills-and-nettings.data.service';
import { SettlementRefillsAndNettingsViewService } from '@page/settlement/components/settlement-refills-and-nettings/services/settlement-refills-and-nettings.view.service';
import { SettlementRefillsAndNettingsDataFlags } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.data.flags';
import { SettlementRefillsAndNettingsDataState } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.data.state';
import { SettlementRefillsAndNettingsViewState } from '@page/settlement/components/settlement-refills-and-nettings/states/settlement-refills-and-nettings.view.state';
import {
  TRefillsAndNettingsDataActions,
  TRefillsAndNettingsForm,
} from '@page/settlement/components/settlement-refills-and-nettings/types/refills-and-nettings.types';
import { IMerchantSearch } from '@store/modules/merchants/interfaces/IMerchantSearch';
import {
  EnRefillsAndNettingsStatus,
  EnRefillsAndNettingsType,
} from '@store/modules/settlement/enums/settlement.enums';
import { IRefillsAndNettings } from '@store/modules/settlement/interfaces/IRefillsAndNettings';
import { IRefillsAndNettingsChannel } from '@store/modules/settlement/interfaces/IRefillsAndNettingsChannel';
import { RefillNettingItem } from '@store/modules/settlement/models/RefillNettingItem.model';
import { TCurrency } from '@store/types/store.types';
import { Observable, ReplaySubject } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { SettlementRefillsAndNettingsFormImports } from './imports/settlement-refills-and-nettings-form.imports';

@UntilDestroy()
@Component({
  selector: 'ng-settlement-refills-and-nettings-form',
  templateUrl: './settlement-refills-and-nettings-form.component.html',
  styleUrls: ['./settlement-refills-and-nettings-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: SettlementRefillsAndNettingsFormImports,
})
export class SettlementRefillsAndNettingsFormComponent
  implements OnInit, OnDestroy, OnInitActionsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  public form: FormGroup<TRefillsAndNettingsForm>;

  public statusOptions: SelectOption[] = this.viewService.getDataFromDB(['form', 'statusOptions']);

  public refillCurrencyOptions: SelectOption[] = this.viewService.getDataFromDB([
    'form',
    'refillCurrencyOptions',
  ]);
  private readonly currencyFormsOptions: TCurrencyC2BForm = this.viewService.getDataFromDB([
    'form',
    'currency-forms-options',
  ]);
  private readonly _formFields$: ReplaySubject<
    ListOption<null, ICurrencyC2BFormControl, string>[]
  > = new ReplaySubject(1);
  public readonly formFields$: Observable<ListOption<null, ICurrencyC2BFormControl, string>[]> =
    this._formFields$.asObservable();

  public viewState: SettlementRefillsAndNettingsViewState = this.viewService.getFullState('state');

  public dataFlags: TSignalState<SettlementRefillsAndNettingsDataFlags> =
    this.dataService.getFullSignalState('flags');

  public dataState: TSignalState<SettlementRefillsAndNettingsDataState> =
    this.dataService.getFullSignalState('state');

  protected channels$: Observable<SelectOption<IRefillsAndNettingsChannel>[]>;

  constructor(
    private dataService: SettlementRefillsAndNettingsDataService,
    private viewService: SettlementRefillsAndNettingsViewService,
    private cdr: ChangeDetectorRef,
  ) {}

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

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TRefillsAndNettingsDataActions) => {
        switch (action.type) {
          case 'get-merchant-currencies':
            this.afterGetMerchantCurrencies(action.payload);
            break;
          case 'create-refills-and-nettings-item':
            this.afterCreateRefillsAndNettingsItem(action.payload);
            break;

          case 'edit-refills-and-nettings-item':
            this.afterEditRefillsAndNettingsItem(action.payload);
            break;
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
          case 'error-create-refills-and-nettings-item': {
            this.afterErrorCreateOrEditRefillsAndNettingsItem();
            break;
          }
          case 'error-edit-refills-and-nettings-item': {
            this.afterErrorCreateOrEditRefillsAndNettingsItem();
            break;
          }
        }
      });
    this.cdr.detectChanges();
  }

  ngOnInit(): void {
    this.initForm();
    this.statusChangesSub();
    this.getCurrenciesForNettingEdit();

    this.channels$ = this.dataService.getRefillsAndNettingsChannels();
    this._formFields$.next(this.currencyFormsOptions[this.form.get('currency').value]);
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  private afterGetMerchantCurrencies(options: SelectOption[]): void {
    switch (options.length) {
      case 0:
        this.alerts.open(
          'The bank account associated with the chosen merchant lacks designated currencies',
          'warning',
        );

        break;

      case 1:
        const { value }: SelectOption = options[0];

        this.setSingleCurrencyForNetting(value);
        break;

      default:
        this.refreshCurrencyForNetting();
        break;
    }
  }

  private afterCreateRefillsAndNettingsItem(item: IRefillsAndNettings): void {
    const { formType }: SettlementRefillsAndNettingsViewState = this.viewState;

    this.viewService.setState('state', 'formMode', null);
    this.alerts.open(`New ${formType} was created`);
  }

  private afterErrorCreateOrEditRefillsAndNettingsItem(): void {
    this.dataService.setSignalState('flags', 'isSavingRefillsAndNettingsItem', false);
    this.alerts.open('Something went wrong, please try again later', 'error');
  }

  private afterEditRefillsAndNettingsItem(item: IRefillsAndNettings): void {
    const { formType }: SettlementRefillsAndNettingsViewState = this.viewState;

    this.viewService.setState('state', 'formMode', null);
    this.alerts.open(`The ${formType} was changed`);
  }

  public changeCurrency(currency: TCurrency): void {
    this._formFields$.next(this.currencyFormsOptions[currency]);
  }

  public get isDisabledReset(): boolean {
    return this.form.pristine || this.dataFlags.isSavingRefillsAndNettingsItem();
  }

  public get isDisabledSave(): boolean {
    return isDisabledForm(this.form);
  }

  private initForm(): void {
    const { formType }: SettlementRefillsAndNettingsViewState = this.viewState;
    const commonControls: TRefillsAndNettingsForm = {
      merchantName: new FormControl(this.setDefaultValueForControl('merchantName'), {
        nonNullable: true,
        validators: [this.merchantValidator()],
      }),

      merchantId: new FormControl(this.setDefaultValueForControl('merchantId'), {
        nonNullable: true,
      }),

      amount: new FormControl(this.setDefaultValueForControl('amount'), {
        nonNullable: true,
      }),

      currency: new FormControl(this.setDefaultValueForControl('currency'), {
        nonNullable: true,
      }),

      status: new FormControl(this.setDefaultValueForControl('status'), {
        nonNullable: true,
      }),

      date: new FormControl(this.setDefaultValueForControl('date'), {
        nonNullable: true,
      }),
    };

    switch (formType) {
      case 'refill':
        this.form = new FormGroup<TRefillsAndNettingsForm>({
          ...commonControls,

          channel: new FormControl(this.setDefaultValueForControl('channel'), {
            nonNullable: true,
          }),

          iban: new FormControl(this.setDefaultValueForControl('iban'), {
            nonNullable: true,
          }),

          sortCode: new FormControl(this.setDefaultValueForControl('sortCode'), {
            nonNullable: true,
          }),

          routingNumber: new FormControl(this.setDefaultValueForControl('routingNumber'), {
            nonNullable: true,
          }),

          beneficiaryName: new FormControl(this.setDefaultValueForControl('beneficiaryName'), {
            nonNullable: true,
          }),

          bankInstitutionNumber: new FormControl(
            this.setDefaultValueForControl('bankInstitutionNumber'),
            {
              nonNullable: true,
            },
          ),

          transitNumber: new FormControl(this.setDefaultValueForControl('transitNumber'), {
            nonNullable: true,
          }),

          brlAccountNumber: new FormControl(this.setDefaultValueForControl('brlAccountNumber'), {
            nonNullable: true,
          }),

          cadAccountNumber: new FormControl(this.setDefaultValueForControl('cadAccountNumber'), {
            nonNullable: true,
          }),

          taxId: new FormControl(this.setDefaultValueForControl('taxId'), {
            nonNullable: true,
          }),

          accountName: new FormControl(this.setDefaultValueForControl('accountName'), {
            nonNullable: true,
          }),

          bankReference: new FormControl(this.setDefaultValueForControl('bankReference'), {
            nonNullable: true,
          }),

          senderName: new FormControl(this.setDefaultValueForControl('senderName'), {
            nonNullable: true,
          }),
        });

        break;

      case 'netting':
        this.form = new FormGroup<TRefillsAndNettingsForm>({
          ...commonControls,
        });

        break;
    }
  }

  private statusChangesSub(): void {
    this.form.controls.status.valueChanges
      .pipe(
        filter(
          (status: EnRefillsAndNettingsStatus) => status === EnRefillsAndNettingsStatus.Rejected,
        ),
        untilDestroyed(this),
      )
      .subscribe(() => this.form.controls.date.setValue(new Date()));
  }

  public cancel(): void {
    this.viewService.setState('state', 'formMode', null);
  }

  public getTitle(): string {
    const { formMode, formType }: SettlementRefillsAndNettingsViewState = this.viewState;

    let title: string;

    switch (formMode) {
      case 'create':
        title = 'New';
        break;

      case 'edit':
        title = 'Editing';
        break;
    }

    return `${title} ${formType}`;
  }

  private setDefaultValueForControl<K extends keyof IRefillsAndNettings>(
    property: K,
  ): IRefillsAndNettings[K] | null {
    const { formMode }: SettlementRefillsAndNettingsViewState = this.viewState;
    const formData: IRefillsAndNettings = this.dataService.getStreamValue('formData$');
    const defaultValues: IRefillsAndNettings = this.viewService.getDataFromDB([
      'form',
      'defaultValues',
    ]);

    switch (formMode) {
      case 'create':
        return defaultValues[property] ?? null;

      case 'edit':
        return formData[property];
    }
  }

  public save(): void {
    const { formMode, formType }: SettlementRefillsAndNettingsViewState = this.viewState;

    const candidateType: EnRefillsAndNettingsType =
      formType === 'refill' ? EnRefillsAndNettingsType.Refill : EnRefillsAndNettingsType.Netting;

    const candidate: RefillNettingItem = new RefillNettingItem({
      type: candidateType,
      ...(this.form.getRawValue() as IRefillsAndNettings),
    });

    switch (formMode) {
      case 'create':
        this.createItem(candidate);
        break;

      case 'edit':
        this.editItem(candidate);
        break;
    }
  }

  private createItem(candidate: RefillNettingItem): void {
    this.dataService.createRefillsAndNettingsItem(candidate);
  }

  private editItem(candidate: RefillNettingItem): void {
    const { id }: IRefillsAndNettings = this.dataService.getStreamValue('formData$');

    candidate.set('id', id);

    this.dataService.editRefillsAndNettingsItem(candidate);
  }

  public getMerchantSearchSub(): (value: string) => Observable<SelectOption<IMerchantSearch>[]> {
    return (value: string) => this.dataService.searchMerchant(value);
  }

  public setSelectedMerchantOption(option: SelectOption<IMerchantSearch>): void {
    this.dataService.setSelectedMerchantOption(option);
    this.form.get('merchantId').setValue(option.params.id);

    if (this.viewState.formType === 'netting') {
      this.form.get('currency').disable();
      this.dataService.getMerchantCurrencies(option.params.id);
    }
  }

  public setSelectedChannelOption(option: SelectOption<IRefillsAndNettingsChannel>): void {
    this.dataService.setSelectedChannelOption(option);
    this.setCurrencyForRefill(option.params.currencies);
  }

  private setCurrencyForRefill(currencies: TCurrency[]): void {
    if (currencies.length === 1) {
      this.form.controls.currency.setValue(currencies[0]);
      this.form.get('currency').disable();
    } else {
      this.form.get('currency').enable();
    }
  }

  private getCurrenciesForNettingEdit(): void {
    const { formType, formMode }: SettlementRefillsAndNettingsViewState = this.viewState;
    const condition: boolean = formType === 'netting' && formMode === 'edit';

    if (condition) {
      const { merchantId }: IRefillsAndNettings = this.dataService.getStreamValue('formData$');

      this.dataService.getMerchantCurrencies(merchantId);
    }
  }

  private merchantValidator(): ValidatorFn {
    return ({ value }: AbstractControl): ValidationErrors => {
      const { selectedMerchantOption }: TSignalState<SettlementRefillsAndNettingsDataState> =
        this.dataState;

      const errorCondition: boolean = selectedMerchantOption()?.value !== value?.trim();

      if (errorCondition) {
        return { incorrectMerchant: true };
      }

      return null;
    };
  }

  private setSingleCurrencyForNetting(value: TCurrency): void {
    this.form.controls.currency.patchValue(value);
    this.form.controls.currency.disable();
  }

  private refreshCurrencyForNetting(): void {
    this.form.controls.currency.reset();
    this.form.controls.currency.enable();
  }
}
