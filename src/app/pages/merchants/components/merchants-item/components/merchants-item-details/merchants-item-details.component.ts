import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  effect,
  EffectRef,
  inject,
  OnDestroy,
  OnInit,
  Signal,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params } from '@angular/router';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { convertDateToTuiFormat } from '@core/modules/form/handlers/form.handlers';
import { DateFormatProviders } from '@core/modules/providers/date-format.provider';
import { OverrideErrorStrategyProvider } from '@core/modules/providers/override-error-strategy.provider';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import {
  FormValidator as AssetsFormValidator,
  FormValueMessage,
  TOverrideErrorsStrategyFn,
} from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Initialize } from '@noda-lib/utils/decorators';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { OnInitActionsListener, OnInitDetectChanges, TSignalState } from '@noda-lib/utils/managers';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { createCompanyCandidate } from '@page/account/handlers';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { MerchantsItemViewService } from '@page/merchants/components/merchants-item/services/merchants-item.view.service';
import { MerchantItemViewFlags } from '@page/merchants/components/merchants-item/states/merchants-item.view.flags';
import {
  TCompanyAsyncValidationProperties,
  TMerchantItemActions,
  TMerchantItemActionsError,
} from '@page/merchants/components/merchants-item/types/merchants-item.types';
import { CompanyStatus } from '@store/modules/account/classes/CompanyStatus';
import { ICompany, ICompanyDetails } from '@store/modules/account/interfaces/ICompany';
import { ICountryV2 } from '@store/modules/locations/interfaces/ICountryV2';
import { IManager } from '@store/modules/managers/interfaces/IManager';
import { EnUserRole } from '@store/modules/users/enums/users.enums';
import { IUser } from '@store/modules/users/interfaces/IUser';
import { RootStore } from '@store/store/classes/Store.model';
import { TuiDay } from '@taiga-ui/cdk';
import { SharedDB } from 'src/app/shared/db/shared.db';

import { MerchantsItemDataFlags } from '../../states/merchants-item.data.flags';
import { MerchantsItemDetailsImports } from './imports';

@Component({
  selector: 'ng-merchants-item-details',
  templateUrl: './merchants-item-details.component.html',
  styleUrls: ['./merchants-item-details.component.scss'],
  imports: MerchantsItemDetailsImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    OverrideErrorStrategyProvider,
    DateFormatProviders,
  ],
})
export class MerchantsItemDetailsComponent
  implements OnInit, OnDestroy, OnInitDetectChanges, OnInitActionsListener, IDeactivateComponent
{
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private alerts: AlertService = inject(AlertService);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private confirmService: ConfirmService = inject(ConfirmService);
  private dataService: MerchantsItemDataService = inject(MerchantsItemDataService);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private fb: FormBuilder = inject(FormBuilder);
  private viewService: MerchantsItemViewService = inject(MerchantsItemViewService);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );

  protected readonly dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');

  protected form: FormGroup;

  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;

  private rootStore: Store<RootStore> = useRootStore();
  public company: Signal<ICompany> = this.rootStore.merchantCompany;

  protected readonly companyDetails: Signal<Partial<ICompanyDetails>> = computed(() => {
    const company = this.company();

    return company ? this.getCompanyDetails(company) : null;
  });
  private companyDetailsEffect: EffectRef = effect(() => {
    const companyDetails: Partial<ICompanyDetails> = this.companyDetails();

    if (companyDetails) {
      this.updateForm(companyDetails);
    }
  });

  protected readonly maxDate: TuiDay = TuiDay.currentLocal();

  public viewFlags: TSignalState<MerchantItemViewFlags> =
    this.viewService.getFullSignalState('flags');

  private noManager: IManager = this.viewService.getDataFromDB([
    'noManager',
  ]);

  protected currentManagerName: Signal<string> = computed(
    () => this.company()?.companyDetails?.managerName ?? this.noManager.name,
  );

  protected readonly industryTypes: SelectOption[] = getDataFromDB(SharedDB, [
    'industryTypes',
  ]);

  private readonly asyncValidationProperties: TCompanyAsyncValidationProperties =
    this.viewService.getDataFromDB([
      'company',
      'asyncValidationProperties',
    ]);
  private readonly asyncValidation: AsyncValidation<TCompanyAsyncValidationProperties> =
    new AsyncValidation(this.asyncValidationProperties);

  protected countriesSignal: Signal<ICountryV2[]> = toSignal(
    this.dataService.getIncorporationCountries(),
  );

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  private deactivateRef$: DeactivateDirective;

  @Initialize()
  public initDetectChangesListener(): void {
    this.dataService.detectChanges('default');
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ type }: TMerchantItemActions): void => {
        switch (type) {
          case 'set-status': {
            break;
          }

          case 'edit-company': {
            this.afterEditMerchantCompany();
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
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ error, type }: TMerchantItemActionsError): void => {
        switch (type) {
          case 'error-edit-company':
            this.afterEditMerchantCompanyError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initForm();
    this.getCompanyInfo();
  }

  ngOnDestroy(): void {
    this.viewService.setSignalState('flags', 'isCompanyFormDisabled', true);
  }

  private getCompanyDetails(company: ICompany): Partial<ICompanyDetails> {
    return {
      ...company.companyDetails,
      incorporationDate: convertDateToTuiFormat(
        String(company.companyDetails.incorporationDate ?? ''),
      ),
    };
  }

  private getErrors(field: TCompanyAsyncValidationProperties[number]): Signal<FormValueMessage[]> {
    return this.asyncValidation.getErrorsSignal(field);
  }

  private initForm(): void {
    this.form = this.fb.group({
      name: [
        null,
        [
          Validators.maxLength(80),
          Validators.required,
          AssetsFormValidator.errorByValue(this.getErrors('name')),
        ],
      ],
      registrationNumber: [
        null,
        [
          Validators.maxLength(120),
          Validators.required,
          AssetsFormValidator.errorByValue(this.getErrors('registrationnumber')),
        ],
      ],
      incorporationDate: [null, [Validators.required]],
      countryCode: [null, [Validators.required]],
      industryType: [null, [Validators.required]],
    });

    this.updateForm();
  }

  private updateForm(companyDetails?: Partial<ICompanyDetails>): void {
    this.form?.patchValue(companyDetails || this.companyDetails());
  }

  private getCompanyInfo(): void {
    const { id }: Params = this.activatedRoute.snapshot.params;

    this.dataService.getCompanyInfoById(id);
  }

  public get isEditable(): boolean {
    const {
      companyDetails: { status },
    }: ICompany = this.rootStore.store.get('merchantCompany');
    const { role }: IUser = this.rootStore.store.get('user');
    const isSaleRole: boolean = role === EnUserRole.Sale;

    return !(CompanyStatus.isBlocked(status) && isSaleRole);
  }

  private afterEditMerchantCompany(): void {
    this.asyncValidation.clearErrors();
    this.form.markAsPristine();
    this.alerts.open('Company edited');
    this.viewService.setSignalState('flags', 'isCompanyFormDisabled', true);
  }

  private afterEditMerchantCompanyError(errors: HttpErrorResponse): void {
    this.asyncValidation.initializeErrors(errors, this.form);
  }

  public get isDisabledDeactivate(): boolean {
    const isEditedMode: boolean = !this.viewFlags.isCompanyFormDisabled();

    const isChangedFormValue: boolean = !this.form.pristine;

    return isEditedMode && isChangedFormValue;
  }

  public toggleFormState(isDisabled: boolean): void {
    this.viewService.setSignalState('flags', 'isCompanyFormDisabled', isDisabled);

    if (isDisabled) {
      this.updateForm();
      this.form.markAsPristine();
    }
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  protected onSave(): void {
    if (this.form.invalid) {
      this.overrideErrorStrategyService.setError();
      updateTreeValidity(this.form);
      scrollToElement('.company .ng-invalid:not(form)');

      return;
    }

    if (!this.form.dirty) {
      this.toggleFormState(true);

      return;
    }

    const { id }: Params = this.activatedRoute.snapshot.params;
    const candidate: Partial<ICompany> = createCompanyCandidate(this.form.getRawValue());

    this.dataService.editCompanyInfo(id, candidate);
  }

  protected onEdit(): void {
    this.toggleFormState(false);
  }

  protected async onCancel(): Promise<void> {
    if (!this.form.dirty) {
      this.toggleFormState(true);

      return;
    }

    const confirmation: boolean = await this.confirmService.confirm();

    if (confirmation) {
      this.toggleFormState(true);
    } else {
      this.confirmService.hidePopup();
    }
  }
}
