import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';
import { MerchantSetDocumentStatus } from '@store/modules/merchants/models/MerchantSetDocument.model';

import { MerchantsItemLegalDocsDeclineImports } from './imports/merchants-item-legal-docs-decline.imports';

@Component({
    selector: 'ng-merchants-item-legal-docs-decline',
    templateUrl: './merchants-item-legal-docs-decline.component.html',
    imports: MerchantsItemLegalDocsDeclineImports,
    styleUrls: ['./merchants-item-legal-docs-decline.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemLegalDocsDeclineComponent implements OnInit {
  public form: UntypedFormGroup;

  @Input() private document: IDocument;
  @Input() public loading: boolean = false;
  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<IMerchantSetDocumentStatus>();

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      reason: [null, Validators.required, []],
      name: [null],
      description: [null],
    });

    this.form.patchValue(this.document);
  }

  public close(): void {
    if (!this.loading) this._close.emit();
  }

  public save(): void {
    const { reason } = this.form.value;
    const document: IMerchantSetDocumentStatus = new MerchantSetDocumentStatus(
      reason,
      EnDocumentsStatus.Rejected,
    );

    this._save.emit(document);
  }
}
