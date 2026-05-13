import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { DocumentStatus } from '@core/modules/documents/classes/DocumentStatus';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, TSignalState } from '@noda-lib/utils/managers';
import { TEnumKeys } from '@noda-lib/utils/types';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { MerchantsItemViewService } from '@page/merchants/components/merchants-item/services/merchants-item.view.service';
import { MerchantsItemDataFlags } from '@page/merchants/components/merchants-item/states/merchants-item.data.flags';
import { MerchantItemViewFlags } from '@page/merchants/components/merchants-item/states/merchants-item.view.flags';
import { EnMerchantAgreementLimits } from '@page/merchants/enums/merchant.enums';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { isBlockedMerchant } from '@store/modules/merchants/handlers/merchants.handlers';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantAgreement } from '@store/modules/merchants/interfaces/IMerchantAgreement';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

import { MerchantsItemAgreementFormImports } from './imports/merchants-item-agreement-form.imports';

@UntilDestroy()
@Component({
    selector: 'ng-merchants-item-agreement-form',
    templateUrl: './merchants-item-agreement-form.component.html',
    styleUrls: ['./merchants-item-agreement-form.component.scss'],
    imports: MerchantsItemAgreementFormImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemAgreementFormComponent
  implements OnInit, OnDestroy, OnInitActionsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  public form: UntypedFormGroup;

  public merchant: IMerchant = this.dataService.getStreamValue('merchant$');
  public agreement$: Observable<IDocumentsAgreement> = this.getAgreementSub();

  public dataFlags: TSignalState<MerchantsItemDataFlags> =
    this.dataService.getFullSignalState('flags');
  public viewFlags: TSignalState<MerchantItemViewFlags> =
    this.viewService.getFullSignalState('flags');

  constructor(
    private fb: UntypedFormBuilder,
    private cdr: ChangeDetectorRef,
    private dataService: MerchantsItemDataService,
    private viewService: MerchantsItemViewService,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  ngOnDestroy(): void {
    this.toggleFormMode(false);
  }

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'save-agreement': {
            this.afterSave();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  private getAgreementSub(): Observable<IDocumentsAgreement> {
    return this.dataService
      .getStream('agreement$')
      .pipe(tap(doc => doc && this.form?.patchValue(doc)));
  }

  public get isCanDeactivate(): boolean {
    return !this.form.pristine;
  }

  private initForm(): void {
    this.form = this.fb.group({
      transactionCost: [
        null,
        [
          Validators.required,
          Validators.min(this.getLimit('TRANSACTION_COST_MIN')),
          Validators.max(this.getLimit('TRANSACTION_COST_MAX')),
        ],
      ],
      reversal: [null, Validators.required],
      disputesProcessing: [null, Validators.required],
      onboardingFee: [null, Validators.required],
      monitoringFee: [null, Validators.required],
      paymentTerms: [null, Validators.required],
      agreementNumber: [null, Validators.required],
    });
  }

  public get disabled(): boolean {
    const agreement: IDocumentsAgreement = this.dataService.getStreamValue('agreement$');

    return (
      isBlockedMerchant(this.merchant) || DocumentStatus.isAccepted(agreement?.document.status)
    );
  }

  public getLimit(prop: TEnumKeys<typeof EnMerchantAgreementLimits>): number {
    return EnMerchantAgreementLimits[prop];
  }

  public get isDisabledSave(): boolean {
    return this.disabled || isDisabledForm(this.form);
  }

  public toggleFormMode(flag: boolean): void {
    this.viewService.setSignalState('flags', 'isEditedAgreementForm', flag);
  }

  public cancel(): void {
    const agreement: IDocumentsAgreement = this.dataService.getStreamValue('agreement$');

    this.form.patchValue(agreement);
    this.toggleFormMode(false);
  }

  public save(): void {
    const { value } = this.form;

    this.dataService.saveAgreement(value as IMerchantAgreement);
  }

  private afterSave(): void {
    this.alerts.open('Form saved');
    this.viewService.setSignalState('flags', 'isEditedAgreementForm', false);
    this.form.markAsPristine();
  }
}
