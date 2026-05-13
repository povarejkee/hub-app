import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DisabledFormStatus } from '@core/modules/form/decorators/decorators';
import { getResponseErrorMessages } from '@core/modules/form/handlers/form.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { DeactivateDirective } from '@core/ui/deactivate/directives/deactivate.directive';
import { IDeactivateComponent } from '@core/ui/deactivate/interfaces/IDeactivateComponent';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantLimits } from '@store/modules/merchants/interfaces/IMerchantLimits';

import { MerchantsItemLimitsDataService } from '../../services/merchants-item-limits.data.service';
import { MerchantsItemLimitsDataFlags } from '../../states/merchants-item-limits.data.flags';
import { TMerchantItemLimitsActions } from '../../types/merchants-item-limits.types';
import { MerchantsItemLimitsImports } from './imports/merchants-item-limits.imports';
import { MerchantsItemLimitsProviders } from './providers/merchants-item-limits.providers';

@UntilDestroy()
@Component({
    selector: 'ng-merchants-item-limits',
    templateUrl: './merchants-item-limits.component.html',
    styleUrls: ['./merchants-item-limits.component.scss'],
    imports: MerchantsItemLimitsImports,
    providers: MerchantsItemLimitsProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemLimitsComponent
  implements OnInit, OnDestroy, OnInitActionsListener, OnInitErrorsListener, IDeactivateComponent
{
  private readonly alerts: AlertService = inject(AlertService);

  public dataFlags: MerchantsItemLimitsDataFlags = this.dataService.getFullState('flags');

  public form: UntypedFormGroup;
  @DisabledFormStatus('form') public disabled: boolean;

  @ViewChild('ngDeactivateRef', { read: DeactivateDirective })
  private deactivateRef$: DeactivateDirective;

  constructor(
    private cdr: ChangeDetectorRef,
    private fb: UntypedFormBuilder,
    private dataService: MerchantsItemLimitsDataService,
    private merchantDataService: MerchantsItemDataService,
  ) {}

  ngOnInit(): void {
    this.getLimits();
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMerchantItemLimitsActions): void => {
        switch (action.type) {
          case 'get-limits': {
            this.afterGetLimits(action.payload);
            break;
          }
          case 'save-limits': {
            this.afterSaveLimits();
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
      .subscribe(({ type, error }) => {
        switch (type) {
          case 'error-save-limits': {
            this.afterErrorSaveLimits(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.dataService.resetStreams(['limits$']);
    this.dataService.unsubscribeByTypes(['get-limits', 'save-limits']);
  }

  public async canDeactivate(): Promise<boolean> {
    return this.deactivateRef$?.canDeactivate();
  }

  public get isDisabledDeactivate(): boolean {
    return !this.form.pristine || this.dataFlags.isSavedLimits;
  }

  private getLimits(): void {
    const { id: merchantId }: IMerchant = this.merchantDataService.getStreamValue('merchant$');

    this.dataService.getLimits(merchantId);
  }

  private afterGetLimits(limits: IMerchantLimits): void {
    this.initForm(limits);
  }

  private initForm(limits: IMerchantLimits): void {
    this.form = this.fb.group({
      averageTransaction: [limits.averageTransaction],
      turnover: [limits.turnover],
    });
  }

  public reset(): void {
    const limits: IMerchantLimits = this.dataService.getStreamValue('limits$');

    this.form.reset(limits);
    this.form.markAsPristine();
  }

  public save(): void {
    const { id: merchantId }: IMerchant = this.merchantDataService.getStreamValue('merchant$');

    this.dataService.saveLimits(merchantId, this.form.value);
  }

  private afterSaveLimits(): void {
    this.alerts.open('Limits has been saved');
    this.form.markAsPristine();
  }

  private afterErrorSaveLimits(error: HttpErrorResponse): void {
    const messages: string[] = getResponseErrorMessages(error);
    const message: string = messages.length ? messages.join('\n') : 'Invalid limits';

    this.alerts.open(message, 'error');
    this.dataService.setState('flags', 'isSavedLimits', false);
  }
}
