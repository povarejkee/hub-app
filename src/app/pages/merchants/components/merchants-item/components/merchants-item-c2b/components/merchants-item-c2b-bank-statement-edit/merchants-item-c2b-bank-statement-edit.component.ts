import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { DocumentStatus } from '@core/modules/documents/classes/DocumentStatus';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';

import { MerchantsItemC2BBankStatementEditImports } from './imports/merchants-item-c2b-bank-statement-edit.imports';

@Component({
  selector: 'ng-merchants-item-c2b-bank-statement-edit',
  templateUrl: './merchants-item-c2b-bank-statement-edit.component.html',
  styleUrls: ['./merchants-item-c2b-bank-statement-edit.component.scss'],
  imports: MerchantsItemC2BBankStatementEditImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemC2BBankStatementEditComponent implements OnInit {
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
    if (!this.loading) {
      this._close.emit();
    }
  }

  public save(): void {
    this._save.emit(this.form.value);
  }
}
