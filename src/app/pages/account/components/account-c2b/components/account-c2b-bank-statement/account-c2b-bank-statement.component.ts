import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  Input,
} from '@angular/core';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { AccountDataService } from '@page/account/services/account.data.service';
import {
  IComment,
  ICommentAddResponse,
  TAccountAction,
  TAccountActionError,
} from '@page/account/types/account.types';
import { IAccountBankSettings } from '@store/modules/account/interfaces/IAccountBankSettings';
import { IAccountBankStatementDocumentPutResponse } from '@store/modules/account/interfaces/IAccountBankStatementDocumentPutResponse';
import { AccountBankSettings } from '@store/modules/account/models/AccountBankSettings.model';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';

import { AccountC2BDataService } from '../../services/account-c2b.data.service';
import { AccountC2BViewService } from '../../services/account-c2b.view.service';
import { AccountC2BDataFlags } from '../../states/account-c2b.data.flags';
import { AccountC2BViewFlags } from '../../states/account-c2b.view.flags';
import { TAccountC2BDataActionError, TAccountC2BDataActions } from '../../types/account-c2b.types';
import { AccountC2BBankStatementImports } from './imports/account-c2b-bank-statement.imports';

@UntilDestroy()
@Component({
    selector: 'ng-account-c2b-bank-statement',
    templateUrl: './account-c2b-bank-statement.component.html',
    styleUrls: ['./account-c2b-bank-statement.component.scss'],
    imports: AccountC2BBankStatementImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountC2BBankStatementComponent
  implements OnInitActionsListener, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);

  @Input() public settings: IAccountBankSettings;

  public dataFlags: AccountC2BDataFlags = this.dataService.getFullState('flags');
  public viewFlags: AccountC2BViewFlags = this.viewService.getFullState('flags');

  constructor(
    private dataService: AccountC2BDataService,
    private accountDataService: AccountDataService,
    private viewService: AccountC2BViewService,
    private cdr: ChangeDetectorRef,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountC2BDataActions) => {
        switch (action.type) {
          case 'add-bank-statement-document': {
            this.afterAddBankStatementDocument(action.payload);
            break;
          }
        }

        this.cdr.detectChanges();
      });

    this.accountDataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe((action: TAccountAction) => {
        switch (action.type) {
          case 'send-comment':
            this.afterSendComment(action.payload);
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
      .subscribe((error: TAccountC2BDataActionError) => {
        switch (error.type) {
          case 'error-add-bank-statement-document': {
            this.afterAddBankStatementDocumentError(error.error);
            break;
          }
        }

        this.cdr.detectChanges();
      });

    this.accountDataService
      .listenErrors()
      .pipe(untilDestroyed(this))
      .subscribe((error: TAccountActionError) => {
        switch (error.type) {
          case 'error-send-comment':
            this.afterSendCommentError(error.error);
            break;
        }
        this.cdr.detectChanges();
      });
  }

  public sendDocument(upload: FileUpload): void {
    const formDataDocument: FormData = upload.convertToFormData();
    this.dataService.addBankStatementDocument(formDataDocument);
  }

  private afterAddBankStatementDocument(response: IAccountBankStatementDocumentPutResponse): void {
    const { fileName }: IDocument = response.document;
    const alertText: string = Boolean(fileName) ? 'File has been sent' : 'File has been deleted';

    this.alerts.open(alertText);
  }

  private afterAddBankStatementDocumentError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);
    this.dataService.setState('flags', 'isSendingBankStatementDocument', false);
    this.alerts.open(alertText, 'error');
  }

  public showCommentModal(flag: boolean): void {
    this.viewService.setState('flags', 'isShowCommentModal', flag);
  }

  public sendComment(text: string): void {
    const comment: IComment = { text };

    this.accountDataService.sendComment(
      null,
      this.settings.bankStatement.id,
      comment,
      'my-account',
    );
  }

  private afterSendComment(response: ICommentAddResponse): void {
    this.showCommentModal(false);
    this.alerts.open('Comment has been added');

    const currentSettings: IAccountBankSettings = this.settings;
    const settings: AccountBankSettings = new AccountBankSettings(currentSettings);
    settings.setBankStatement({
      commentsCount: response.commentsCount,
      commentAllowed: response.commentAllowed,
    });

    this.dataService.emitToStream('settings$', settings);
  }

  private afterSendCommentError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.showCommentModal(false);
    this.accountDataService.setState('flags', 'isSendingComment', false);
    this.alerts.open(alertText, 'error');
  }
}
