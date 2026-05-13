import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  Input,
} from '@angular/core';
import { SelectOption } from '@core/modules/form/classes/SelectOption';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfirmService } from '@core/ui/confirm/services/confirm.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { MerchantsItemDataService } from '@page/merchants/components/merchants-item/services/merchants-item.data.service';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IMerchant } from '@store/modules/merchants/interfaces/IMerchant';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';

import { MerchantsItemC2BDataService } from '../../services/merchants-item-c2b.data.service';
import { MerchantsItemC2BViewService } from '../../services/merchants-item-c2b.view.service';
import { MerchantsItemC2BDataFlags } from '../../states/merchants-item-c2b.data.flags';
import { MerchantsItemC2BViewState } from '../../states/merchants-item-c2b.view.state';
import {
  TMerchantItemC2BBankStatementModalType,
  TMerchantsItemC2BDataAction,
} from '../../types/merchants-item-c2b.types';
import { MerchantsItemC2BBankStatementImports } from './imports/merchants-item-c2b-bank-statement.imports';

@UntilDestroy()
@Component({
  selector: 'ng-merchants-item-c2b-bank-statement',
  templateUrl: './merchants-item-c2b-bank-statement.component.html',
  styleUrls: ['./merchants-item-c2b-bank-statement.component.scss'],
  imports: MerchantsItemC2BBankStatementImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemC2BBankStatementComponent
  implements OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  @Input() public settings: IAccountBankSettings;

  public dataFlags: MerchantsItemC2BDataFlags = this.dataService.getFullState('flags');
  public viewState: MerchantsItemC2BViewState = this.viewService.getFullState('state');

  public statusOptions: SelectOption[] = this.viewService.getDataFromDB([
    'bankStatement',
    'status',
    'options',
  ]);

  constructor(
    private dataService: MerchantsItemC2BDataService,
    private merchantsItemDataService: MerchantsItemDataService,
    private viewService: MerchantsItemC2BViewService,
    private confirmService: ConfirmService,
    private cdr: ChangeDetectorRef,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TMerchantsItemC2BDataAction): void => {
        switch (action.type) {
          case 'set-document-status':
            this.afterSetDocumentStatus(action.payload);
            break;
          case 'edit-document':
            this.afterEditDocument();
        }

        this.cdr.detectChanges();
      });
  }

  @Initialize()
  public initErrorsListener(): void {}

  public setDocumentStatus(value: EnDocumentsStatus): void {
    switch (value) {
      case EnDocumentsStatus.Done: {
        this.confirmAcceptDocument();
        break;
      }
      case EnDocumentsStatus.Rejected: {
        this.showModal('decline');
        break;
      }
      default: {
        this.setMerchantDocumentStatus({ status: value, rejectReason: null });
      }
    }
  }

  public async confirmAcceptDocument(): Promise<void> {
    const isAcceptDocument: boolean = await this.confirmService.confirm({
      title: 'Confirm the bank statement?',
      subtitle: '',
      isNegativeAction: false,
      loading: { primary: true },
      buttons: {
        primary: ['Confirm'],
        secondary: ['Cancel'],
      },
    });

    if (isAcceptDocument) {
      this.setMerchantDocumentStatus({ status: EnDocumentsStatus.Done, rejectReason: null });
      this.cdr.detectChanges();
    }
  }

  public declineDocument(rejectReason: string): void {
    this.setMerchantDocumentStatus({ status: EnDocumentsStatus.Rejected, rejectReason });
  }

  private setMerchantDocumentStatus(candidate: IMerchantSetDocumentStatus): void {
    const { id: merchantId }: IMerchant = this.merchantsItemDataService.getStreamValue('merchant$');
    this.dataService.setDocumentStatus(merchantId, this.settings.bankStatement.id, candidate);
  }

  private afterSetDocumentStatus(status: EnDocumentsStatus): void {
    let message: string = '';

    switch (status) {
      case EnDocumentsStatus.Done: {
        this.confirmService.hidePopup();
        message = `Document is accepted`;
        break;
      }
      case EnDocumentsStatus.Rejected: {
        this.showModal(null);
        message = 'Document was rejected';
        break;
      }
      default: {
        message = 'Document status has been changed';
      }
    }

    this.alerts.open(message);
  }

  public editDocument(document: IMerchantsSaveDocument): void {
    const { id: merchantId }: IMerchant = this.merchantsItemDataService.getStreamValue('merchant$');
    this.dataService.editDocument(merchantId, this.settings.bankStatement.id, document);
  }

  private afterEditDocument(): void {
    this.showModal(null);
  }

  public showModal(type: TMerchantItemC2BBankStatementModalType | null): void {
    this.viewService.setState('state', 'showModalType', type);
  }
}
