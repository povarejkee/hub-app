import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { DocumentStatus } from '@core/modules/documents/classes/DocumentStatus';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';

import { MerchantsItemLegalDocsEditImports } from './imports/merchants-item-legal-docs-edit.imports';

@Component({
  selector: 'ng-merchants-item-legal-docs-edit',
  templateUrl: './merchants-item-legal-docs-edit.component.html',
  styleUrls: ['./merchants-item-legal-docs-edit.component.scss'],
  imports: MerchantsItemLegalDocsEditImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemLegalDocsEditComponent implements OnInit {
  public form: UntypedFormGroup;

  @Input() public document: IDocument;
  @Input() public loading: boolean = false;
  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<IMerchantsSaveDocument>();

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      name: [null, Validators.required],
      description: [null],
    });

    this.addControl();
    this.form.patchValue(this.document);
  }

  private addControl(): void {
    const { status } = this.document;

    if (DocumentStatus.isRejected(status)) {
      this.form.addControl('rejectReason', new UntypedFormControl(this.document.rejectReason));
    }
  }

  public get disabled(): boolean {
    return isDisabledForm(this.form, this.loading);
  }

  public close(): void {
    if (!this.loading) this._close.emit();
  }

  public save(): void {
    this._save.emit(this.form.value);
  }
}
