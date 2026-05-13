import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { pickControlErrors } from '@core/managers/helpers/pick-controll-error.helper';
import { OnInitErrorPicker } from '@core/managers/interfaces/hooks/OnInitErrorPicker';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { TableColumn } from '@core/ui/table/classes/TableColumn';
import { TableRowsRequest$ } from '@core/ui/table/types/table.types';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { MerchantsDataFlags } from '@page/merchants/states/merchants.data.flags';
import { MerchantsViewFlags } from '@page/merchants/states/merchants.view.flags';
import { MerchantActions } from '@page/merchants/types/merchants.types';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { MerchantSave } from '@store/modules/merchants/models/MerchantSave.model';
import { Observable } from 'rxjs';

import { MerchantsDataService } from '../../services/merchants.data.service';
import { MerchantsViewService } from '../../services/merchants.view.service';
import { MerchantsTableImports } from './imports/merchants-table.imports';

@UntilDestroy()
@Component({
    selector: 'ng-merchants-table',
    templateUrl: './merchants-table.component.html',
    styleUrls: ['./merchants-table.component.scss'],
    imports: MerchantsTableImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsTableComponent
  implements OnInitActionsListener, OnInitErrorsListener, OnInitErrorPicker
{
  private readonly alerts: AlertService = inject(AlertService);

  public readonly merchants$: TableRowsRequest$<IMerchant> = this.dataService.getMerchants();
  public readonly columns: TableColumn[] = this.viewService.getDataFromDB(['table', 'columns']);

  public readonly dataFlags: MerchantsDataFlags = this.dataService.getFullState('flags');
  public readonly viewFlags: MerchantsViewFlags = this.viewService.getFullState('flags');

  @ViewChild('defaultCellTpl', { read: TemplateRef })
  private defaultCellTpl: TemplateRef<any>;
  @ViewChild('statusCellTpl', { read: TemplateRef })
  private statusCellTpl: TemplateRef<any>;
  @ViewChild('isActiveCellTpl', { read: TemplateRef })
  private isActiveCellTpl: TemplateRef<any>;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private dataService: MerchantsDataService,
    public viewService: MerchantsViewService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: MerchantActions) => {
        switch (action.type) {
          case 'add-merchant': {
            this.afterAddMerchant();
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
      .subscribe(({ type }) => {
        switch (type) {
          case 'error-add-merchant': {
            this.afterAddMerchantError();
            break;
          }
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  public pickFormControlErrors(formControlName: string): Observable<string[]> {
    return pickControlErrors(this.dataService, formControlName);
  }

  public getCellTemplate(type: string): TemplateRef<any> {
    switch (type) {
      case 'status': {
        return this.statusCellTpl;
      }
      case 'isActive': {
        return this.isActiveCellTpl;
      }
      default: {
        return this.defaultCellTpl;
      }
    }
  }

  public showAddMerchantModal(flag: boolean): void {
    this.viewService.setState('flags', 'isShowAddMerchantModal', flag);
  }

  public navigateToDetails(merchant: IMerchant): void {
    this.router.navigate([merchant.id], { relativeTo: this.activatedRoute });
  }

  public addMerchant(merchant: MerchantSave): void {
    this.dataService.addMerchant(merchant);
  }

  public afterAddMerchant(): void {
    this.viewService.setState('flags', 'isShowAddMerchantModal', false);
    this.alerts.open('Email with registration link was sent');
  }

  public afterAddMerchantError(): void {
    this.dataService.setState('flags', 'isSavedMerchant', false);
  }

  public afterFetchMerchantsError = (error: HttpErrorResponse): void => {
    this.alerts.open(getAlertTextByServerError(error), 'warning');
  };
}
