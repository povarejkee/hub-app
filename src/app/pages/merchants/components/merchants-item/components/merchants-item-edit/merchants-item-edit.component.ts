import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  OnInit,
  output,
  OutputEmitterRef,
} from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { IApplication } from '@core/interfaces/IApplication';
import { IRejectReason } from '@core/interfaces/IRejectReason';
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { assign } from '@noda-lib/utils/handlers';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchantEditDocument } from '@store/modules/merchants/interfaces/IMerchantEditDocument';

import { TDocumentForm } from '../../types/merchants-item.types';
import { MerchantsItemEditImports } from './imports/merchants-item-edit.imports';

@Component({
    selector: 'ng-merchants-item-edit',
    templateUrl: './merchants-item-edit.component.html',
    styleUrls: ['./merchants-item-edit.component.scss'],
    imports: MerchantsItemEditImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemEditComponent implements OnInit {
  public form: UntypedFormGroup;

  protected readonly document: InputSignal<IApplication | IDocument> = input.required();
  protected readonly type: InputSignal<TDocumentForm> = input.required();

  protected readonly loading: InputSignal<boolean> = input<boolean>(false);

  protected readonly _save: OutputEmitterRef<IMerchantEditDocument | IRejectReason> = output({
    alias: 'save',
  });
  protected readonly _close: OutputEmitterRef<void> = output({ alias: 'close' });

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group({
      rejectReason: [null],
    });

    this.form.patchValue(this.document());
  }

  public get disabled(): boolean {
    return isDisabledForm(this.form);
  }

  public close(): void {
    if (!this.loading()) this._close.emit();
  }

  public save(): void {
    switch (this.type()) {
      case 'application': {
        this._save.emit(this.form.value);

        break;
      }
      default: {
        const value: IMerchantEditDocument = assign(this.document(), this.form.value);

        this._save.emit(value);
      }
    }
  }
}
