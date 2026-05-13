import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  Input,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { FileUpload } from '@core/ui/file/classes/FileUpload';
import { UploadFileComponent } from '@core/ui/file/components/upload-file/upload-file.component';

import { IDocumentFormConfig } from '../interfaces/IDocumentFormConfig';
import { ISignedDocumentConfig } from '../interfaces/ISignedDocumentConfig';
import { DocumentSignFormImports } from './imports/document-sign-form.imports';

@Component({
    selector: 'ng-document-sign-form',
    templateUrl: './document-sign-form.component.html',
    styleUrls: ['./document-sign-form.component.scss'],
    imports: DocumentSignFormImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DocumentSignFormComponent {
  @Input() public disabled: boolean = false;
  @Input({ required: true }) public formDataLocator: string;
  @Input({ required: true }) public status: number | string;
  @Input({ required: true })
  public documentFormConfig: IDocumentFormConfig;
  @Input({ required: true })
  public signedDocumentConfig: ISignedDocumentConfig;
  @Input({ required: true })
  public changeFileHandler: (upload: FileUpload) => void;

  @ContentChild('documentAcceptedTpl', { read: TemplateRef })
  public documentAcceptedTpl: TemplateRef<any>;

  @ViewChild('uploadFileRef', { static: false })
  public uploadComponent: UploadFileComponent;
}
