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
import { isDisabledForm } from '@core/modules/form/handlers/form.handlers';
import { EnDocumentsStatus } from '@store/modules/documents/enums/documents.enums';
import { IDocument } from '@store/modules/documents/interfaces/IDocument';
import { IMerchantSetDocumentStatus } from '@store/modules/merchants/interfaces/IMerchantSetDocumentStatus';

import { TDocumentForm } from '../../types/merchants-item.types';
import { MerchantsItemDeclineImports } from './imports/merchants-item-decline.imports';

@Component({
    selector: 'ng-merchants-item-decline',
    templateUrl: './merchants-item-decline.component.html',
    styleUrls: ['./merchants-item-decline.component.scss'],
    imports: MerchantsItemDeclineImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MerchantsItemDeclineComponent implements OnInit {
  public form: UntypedFormGroup;

  protected document: InputSignal<IApplication | IDocument> = input.required();
  protected type: InputSignal<TDocumentForm> = input.required();
  protected loading: InputSignal<boolean> = input(false);

  protected readonly _save: OutputEmitterRef<IMerchantSetDocumentStatus> = output({
    alias: 'save',
  });
  protected readonly _close: OutputEmitterRef<void> = output({ alias: 'close' });

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = this.fb.group(this.controlsConfig);

    const { rejectReason }: IDocument = this.document() as IDocument;

    this.form.patchValue({ rejectReason });
  }

  public get disabled(): boolean {
    return isDisabledForm(this.form);
  }

  public close(): void {
    !this.loading() && this._close.emit();
  }

  public save(): void {
    this._save.emit(this.form.value);
  }

  private get controlsConfig(): Record<string, any> {
    switch (this.type()) {
      case 'application': {
        return {
          rejectReason: [null],
        };
      }
      default: {
        return {
          status: [EnDocumentsStatus.Rejected],
          rejectReason: [null],
        };
      }
    }
  }
}
