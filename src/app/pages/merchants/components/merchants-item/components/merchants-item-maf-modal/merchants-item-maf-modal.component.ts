import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocumentsMaf } from '@store/modules/documents/interfaces/IDocumentsMaf';
import { MerchantSetDocumentStatus } from '@store/modules/merchants/models/MerchantSetDocument.model';

import { MerchantsItemMafModalImports } from './imports/merchants-item-maf-modal.imports';

@Component({
  selector: 'ng-merchants-item-documents-maf-modal',
  templateUrl: './merchants-item-maf-modal.component.html',
  styleUrls: ['./merchants-item-maf-modal.component.scss'],
  imports: MerchantsItemMafModalImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemMafModalComponent implements OnInit {
  public form: UntypedFormGroup;

  @Input() private document: IDocumentsMaf;
  @Input() public loading: boolean = false;
  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<MerchantSetDocumentStatus>();

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      rejectReason: [null, Validators.required, []],
    });

    this.form.patchValue(this.document);
  }

  public close(): void {
    if (!this.loading) this._close.emit();
  }

  public get disabled(): boolean {
    return isDisabledForm(this.form);
  }

  public save(): void {
    const { rejectReason } = this.form.value;
    const document: MerchantSetDocumentStatus = new MerchantSetDocumentStatus(
      rejectReason,
      EnDocumentsStatus.Rejected,
    );

    this._save.emit(document);
  }
}
