import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { RolesUtils } from '@core/classes/RolesUtils';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { convertToSelectOptions } from '@core/modules/form/handlers/form.handlers';
import { OverrideErrorStrategyService } from '@core/modules/services/override-error-strategy.service';
import { MaskitoOptions } from '@maskito/core';
import { maskitoNumberOptionsGenerator } from '@maskito/kit';
import { TOverrideErrorsStrategyFn } from '@noda-lib/assets/form';
import { Initialize } from '@noda-lib/utils/decorators';
import { updateTreeValidity } from '@noda-lib/utils/form';
import { useApiHub } from '@noda-lib/utils/http';
import { Store, useRootStore } from '@noda-lib/utils/store';
import { MerchantsApiHub } from '@page/merchants/api';
import { TResellerMerchant } from '@page/merchants/types/merchants.types';
import { ShortLinksDataService } from '@page/short-links/services/short-links.data.service';
import { ShortLinksDataFlags } from '@page/short-links/states/short-links.data.flags';
import { ShortLinksDataState } from '@page/short-links/states/short-links.data.state';
import { TShortLinkAction } from '@page/short-links/types/short-links.types';
import {
  ICreateShortLinkFormatted,
  IShortLinksItem,
} from '@store/modules/short-links/interfaces/IShortLinks';
import { RootStore } from '@store/store/classes/Store.model';
import { TCurrency } from '@store/types/store.types';
import { tap } from 'rxjs';

import { ShortLinkCreateImports, ShortLinkCreateProviders } from './imports';

@Component({
  selector: 'ng-short-link-create',
  templateUrl: './short-link-create.component.html',
  styleUrls: ['./short-link-create.component.scss'],
  imports: ShortLinkCreateImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: ShortLinkCreateProviders,
})
export class ShortLinkCreateComponent implements OnInit {
  private fb: FormBuilder = inject(FormBuilder);
  private dataService: ShortLinksDataService = inject(ShortLinksDataService);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  private destroyRef: DestroyRef = inject(DestroyRef);
  private overrideErrorStrategyService: OverrideErrorStrategyService = inject(
    OverrideErrorStrategyService,
  );
  protected merchantsApiHub: MerchantsApiHub = useApiHub(MerchantsApiHub);

  protected form: UntypedFormGroup;
  protected readonly maxChars: number = 255;
  protected readonly isShowErrors: TOverrideErrorsStrategyFn =
    this.overrideErrorStrategyService.isShowErrors;
  protected readonly amountMask: MaskitoOptions = maskitoNumberOptionsGenerator({
    decimalSeparator: '.',
    min: 0.01,
    maximumFractionDigits: 2,
  });

  protected readonly dataFlags: ShortLinksDataFlags = this.dataService.getFullState('flags');
  protected readonly dataState: ShortLinksDataState = this.dataService.getFullState('state');

  private rootStore: Store<RootStore> = useRootStore();
  protected isResellerMerchant: boolean = RolesUtils.isReseller(
    this.rootStore.store.get('accountMerchant'),
  );

  private selectedMerchantId: WritableSignal<string> = signal(null);
  protected merchantCurrencyOptions: Signal<TCurrency[]> = computed(() => {
    if (!this.isResellerMerchant) {
      return this.dataState.merchantCurrencyOptions;
    }

    const selectedMerchant: TResellerMerchant = this.merchantsApiHub.getResellerMerchants$
      .value()
      ?.find(merchant => merchant.id === this.selectedMerchantId());

    if (!selectedMerchant?.currencies?.length) {
      return [];
    }

    return selectedMerchant.currencies;
  });

  protected readonly showDetails: InputSignal<(item: IShortLinksItem) => void> = input();

  protected readonly cancel: OutputEmitterRef<void> = output();

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((action: TShortLinkAction) => {
        switch (action.type) {
          case 'get-currencies':
            this.afterGetMerchantCurrencies(action.payload);
            break;
          case 'create-link':
            this.checkTotalItems();
            this.afterCreateLink(action.payload);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  ngOnInit(): void {
    this.initForm();
    this.initCurrencyOptions();
    this.trackMerchantControl();

    if (this.isResellerMerchant) {
      this.getResellerMerchants();
    }
  }

  public get isFormDirty(): boolean {
    return this.form?.dirty;
  }

  private initForm(): void {
    this.form = this.fb.group({
      merchantId: this.fb.control(null, this.isResellerMerchant ? [Validators.required] : []),
      name: this.fb.control(null, [
        Validators.required,
      ]),
      currency: this.fb.control(null, [
        Validators.required,
      ]),
      amount: this.fb.control(null, [
        Validators.required,
      ]),
      paymentDescription: this.fb.control(null, [
        Validators.required,
        Validators.maxLength(this.maxChars),
      ]),
    });
  }

  private initCurrencyOptions(): void {
    if (this.isResellerMerchant) {
      return;
    }

    const currencies: TCurrency[] = this.dataState.merchantCurrencyOptions;

    if (currencies?.length) {
      this.setCurrency(currencies[0]);

      return;
    }

    this.dataService.getMerchantCurrencies();
  }

  private setMerchantIdAndCurrencyOptions(merchantId: string): void {
    this.selectedMerchantId.set(merchantId);
    this.setCurrency(null);

    if (this.merchantCurrencyOptions()?.length) {
      this.setCurrency(this.merchantCurrencyOptions()[0]);
    }
  }

  private trackMerchantControl(): void {
    if (!this.isResellerMerchant) {
      return;
    }

    this.form.controls.merchantId.valueChanges
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap(merchantId => this.setMerchantIdAndCurrencyOptions(merchantId)),
      )
      .subscribe();
  }

  private afterGetMerchantCurrencies(options: TCurrency[]): void {
    if (options.length) {
      this.setCurrency(options[0]);
    }
  }

  private setCurrency(value: TCurrency): void {
    this.form.controls.currency.patchValue(value);
  }

  private afterCreateLink(item: IShortLinksItem): void {
    this.form.reset();
    this.showDetails()(item);
    this.dataService.resetDetails();
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.overrideErrorStrategyService.setError();
      updateTreeValidity(this.form);
      scrollToElement('.new-short-link .ng-invalid:not(form)');

      return;
    }

    const data: ICreateShortLinkFormatted = this.form.value;

    this.dataService.createShortLink(data);
  }

  protected onCancelHandler(): void {
    this.cancel.emit();
  }

  protected convertResellerMerchantsToSelectOptions(
    merchants: TResellerMerchant[],
  ): SelectOption[] {
    return convertToSelectOptions(merchants, 'name', 'id');
  }

  protected stringifyMerchantOptions(option: SelectOption<TResellerMerchant>): string {
    return `${option.title} | ${option.value}`;
  }

  private getResellerMerchants(): void {
    this.merchantsApiHub.getResellerMerchants$.send();
  }

  // чтобы не показывать EMPTY LIST блок, до перезагрузки страницы
  private checkTotalItems(): void {
    const totalItems: number = this.dataService.getState('state', 'totalItems');
    if (totalItems === 0) {
      this.dataService.setState('state', 'totalItems', 1);
    }
  }
}
