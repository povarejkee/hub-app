import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';

import { MerchantsItemC2BBankStatementDeclineImports } from './imports/merchants-item-c2b-bank-statement-decline.imports';

@Component({
    selector: 'ng-merchants-item-c2b-bank-statement-decline',
    templateUrl: './merchants-item-c2b-bank-statement-decline.component.html',
    styleUrls: ['./merchants-item-c2b-bank-statement-decline.component.scss'],
    imports: MerchantsItemC2BBankStatementDeclineImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemC2BBankStatementDeclineComponent implements OnInit {
  public form: UntypedFormGroup;

  @Input() private document: IDocument;
  @Input() public loading: boolean = false;
  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<string>();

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
    if (!this.loading) {
      this._close.emit();
    }
  }

  public save(): void {
    const { reason } = this.form.value;
    this._save.emit(reason);
  }
}
