import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { getAlertTextByServerError } from '@core/handlers/utility.handlers';
import { DocumentStatus } from '@core/modules/documents/classes/DocumentStatus';
import { AlertService } from '@core/modules/services/alert/alert.service';
import { ConfigFactory } from '@core/ui/document-sign-form/classes/ConfigFactory';
import { IDocumentFormConfig } from '@core/ui/document-sign-form/interfaces/IDocumentFormConfig';
import { ISignedDocumentConfig } from '@core/ui/document-sign-form/interfaces/ISignedDocumentConfig';
import { TDownload } from '@core/ui/download/types/download.types';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { covertArrayToFormData, filename } from '@core/ui/file/handlers/file.handlers';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Bind, Initialize } from '@noda-lib/utils/decorators';
import { OnInitActionsListener, OnInitErrorsListener } from '@noda-lib/utils/managers';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IDocumentsAgreement } from '@store/modules/documents/interfaces/IDocumentsAgreement';
import { IDocumentsMaf } from '@store/modules/documents/interfaces/IDocumentsMaf';
import { Observable } from 'rxjs';

import { AccountAgreementDataService } from '../../services/account-agreement.data.service';
import { AccountAgreementDataFlags } from '../../states/account-agreement.data.flags';
import { AccountAgreementImports } from './imports/account-agreement.imports';
import { AccountAgreementProviders } from './providers/account-agreement.providers';

@UntilDestroy()
@Component({
    selector: 'ng-account-agreement',
    templateUrl: './account-agreement.component.html',
    styleUrls: ['./account-agreement.component.scss'],
    imports: AccountAgreementImports,
    providers: AccountAgreementProviders,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountAgreementComponent
  implements OnInit, OnInitActionsListener, OnDestroy, OnInitErrorsListener
{
  private readonly alerts: AlertService = inject(AlertService);
  public uploadForm: FileUpload = null;

  public agreement$: Observable<IDocumentsAgreement> = this.dataService.getStream('agreement$');
  public maf$: Observable<IDocumentsMaf> = this.dataService.getStream('maf$');
  public dataFlags: AccountAgreementDataFlags = this.dataService.getFullState('flags');

  constructor(
    private cdr: ChangeDetectorRef,
    private dataService: AccountAgreementDataService,
  ) {}

  @Initialize()
  public initActionsListener(): void {
    this.dataService
      .listenActions()
      .pipe(untilDestroyed(this))
      .subscribe(action => {
        switch (action.type) {
          case 'send-document': {
            this.afterSend();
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
          case 'error-send-document':
            this.afterSendError(error);
            break;
        }

        this.cdr.detectChanges();
      });
  }

  @Bind()
  public getAgreementFormConfig(document: IDocument): IDocumentFormConfig {
    return ConfigFactory.createDocumentFormConfig(
      this.getDownloadFormUrl(document),
      this.getDownloadFileName(document),
      this.getDownloadType(document),
      this.isDownloadDisabled,
    );
  }

  @Bind()
  public getSignedAgreementConfig(document: IDocument): ISignedDocumentConfig {
    return ConfigFactory.createSignedDocumentConfig(
      document,
      document.url,
      this.dataFlags.isUploadedAgreement,
    );
  }

  @Bind()
  public changeFile(upload: FileUpload): void {
    upload.setJSON({ id: upload.payload.data.id });
    this.uploadForm = upload;
    const formData: FormData = covertArrayToFormData([this.uploadForm], 'documents');

    this.dataService.sendAgreementDocument(formData);
  }

  ngOnInit(): void {
    this.dataService.getAgreementDocument();
    this.dataService.getMaf();
  }

  ngOnDestroy(): void {
    this.dataService.destroy();
  }

  private afterSend(): void {
    this.uploadForm = null;
    this.alerts.open('Document has been sent');
  }

  private afterSendError(error: HttpErrorResponse): void {
    const alertText: string = getAlertTextByServerError(error);

    this.dataService.setState('flags', 'isUploadedAgreement', false);
    this.alerts.open(alertText, 'error');
  }

  public get disabled(): boolean {
    const maf: IDocumentsMaf = this.dataService.getStreamValue('maf$');

    if (maf) {
      return !DocumentStatus.isAccepted(maf.document.status);
    }

    return true;
  }

  private isDefaultDoc(document: IDocument): boolean {
    return !DocumentStatus.isAccepted(document.status);
  }

  public getDownloadFormUrl(document: IDocument): string {
    return this.isDefaultDoc(document) ? '@/documents/agreement/document' : document.url;
  }

  public getDownloadType(document: IDocument): TDownload {
    return this.isDefaultDoc(document) ? 'request' : 'url';
  }

  public getDownloadFileName(document: IDocument): string {
    return this.isDefaultDoc(document) ? 'agreement.docx' : filename(document.url);
  }

  public isAgreementFileExists(document: IDocument): boolean {
    const { fileName, url }: IDocument = document;

    return Boolean(fileName && url);
  }

  public get isDownloadDisabled(): boolean {
    return this.dataFlags.isUploadedAgreement || this.disabled;
  }
}
