import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { IMerchantsSaveDocument } from '@store/modules/merchants/interfaces/IMerchantSaveDocument';

import { MerchantsItemLegalDocsAddImports } from './imports/merchants-item-legal-docs-add.imports';

@Component({
    selector: 'ng-merchants-item-legal-docs-add',
    templateUrl: './merchants-item-legal-docs-add.component.html',
    styleUrls: ['./merchants-item-legal-docs-add.component.scss'],
    imports: MerchantsItemLegalDocsAddImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemLegalDocsAddComponent implements OnInit {
  public form: UntypedFormGroup;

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
      description: [],
    });
  }

  public close(): void {
    if (!this.loading) this._close.emit();
  }

  public save(): void {
    this._save.emit(this.form.value);
  }
}
