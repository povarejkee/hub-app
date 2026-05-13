import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  OnDestroy,
  Output,
  ViewChild,
} from '@angular/core';
import { scrollToElement } from '@core/handlers/utility.handlers';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitErrorsListener, TSignalState } from '@noda-lib/utils/managers';
import { ReconciliationItemDataToMatchComponent } from '@page/reconciliation/components/reconciliation-item-data-to-match/reconciliation-item-data-to-match.component';
import { ReconciliationDataService } from '@page/reconciliation/services/reconciliation.data.service';
import { ReconciliationViewService } from '@page/reconciliation/services/reconciliation.view.service';
import { ReconciliationDataFlags } from '@page/reconciliation/states/reconciliation.data.flags';
import { ReconciliationViewState } from '@page/reconciliation/states/reconciliation.view.state';
import { TReconciliationActionError } from '@page/reconciliation/types/reconciliation.types';
import { IReconciliation } from '@store/modules/reconciliation/interfaces/IReconciliation';
import { Observable } from 'rxjs';

import { ReconciliationItemModalImports } from './imports/reconciliation-item-modal.imports';

@UntilDestroy()
@Component({
  selector: 'ng-reconciliation-item-modal',
  templateUrl: './reconciliation-item-modal.component.html',
  styleUrls: ['./reconciliation-item-modal.component.scss'],
  imports: ReconciliationItemModalImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReconciliationItemModalComponent implements OnDestroy, OnInitErrorsListener {
  protected readonly reconciliation$: Observable<IReconciliation> =
    this.dataService.getStream('reconciliation$');

  protected readonly viewState: TSignalState<ReconciliationViewState> =
    this.viewService.getFullSignalState('state');
  protected readonly dataFlags: TSignalState<ReconciliationDataFlags> =
    this.dataService.getFullSignalState('flags');

  @Output('close')
  private _close: EventEmitter<void> = new EventEmitter<void>();

  @ViewChild(ReconciliationItemDataToMatchComponent)
  private dataToMatchForm: ReconciliationItemDataToMatchComponent;

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: ReconciliationDataService,
    private viewService: ReconciliationViewService,
  ) {}

  @Initialize()
  initErrorsListener(): void {
    this.dataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe(({ type, error }: TReconciliationActionError) => {
        switch (type) {
          case 'error-save-reconciliation': {
            this.afterSaveError();
            break;
          }

          case 'error-get-merchant': {
            this.afterGetMerchantError(error);
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.destroy();
  }

  private afterSaveError(): void {
    this.dataService.setSignalState('flags', 'isSavingReconciliation', false);
    this.dataToMatchForm.detect();
  }

  private afterGetMerchantError(error: HttpErrorResponse): void {
    if (error.status === HttpStatusCode.NotFound) {
      this.dataToMatchForm.detect();

      this.dataToMatchForm.form.controls.merchantId.setErrors({
        noMerchant: true,
      });
    }
  }

  public get isDisabledReset(): boolean {
    return (
      this.dataFlags.isSavingReconciliation() ||
      this.dataFlags.isLoadingMerchant() ||
      this.dataToMatchForm?.form.pristine
    );
  }

  public get isDisabledSave(): boolean {
    return (
      this.dataToMatchForm?.form.pristine ||
      this.dataFlags.isLoadingMerchant() ||
      this.dataToMatchForm?.form.invalid
    );
  }

  public close(): void {
    this._close.emit();
  }

  public reset(): void {
    this.dataToMatchForm.resetData();
    this.dataToMatchForm.detect();
    this.viewService.setSignalState('state', 'errorStrategy', 'pristine');
  }

  public save(): void {
    if (this.dataToMatchForm?.form.invalid) {
      this.viewService.setSignalState('state', 'errorStrategy', 'default');
      scrollToElement('mat-error');

      return;
    }

    this.dataToMatchForm.save();
  }

  private destroy(): void {
    this.dataService.destroy();
    this.viewService.destroy();
  }
}
