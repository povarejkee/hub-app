import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';

import { MerchantsItemContractConfirmModalImports } from './imports/merchants-item-contract-confirm-modal.imports';

@Component({
  selector: 'ng-merchants-item-contract-confirm-modal',
  templateUrl: './merchants-item-contract-confirm-modal.component.html',
  styleUrls: ['./merchants-item-contract-confirm-modal.component.scss'],
  imports: MerchantsItemContractConfirmModalImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchantsItemContractConfirmModalComponent {
  protected comment: string = '';

  protected loading: InputSignal<boolean> = input(false);

  protected _save: OutputEmitterRef<string> = output({ alias: 'save' });
  protected _close: OutputEmitterRef<void> = output({ alias: 'close' });

  protected close(): void {
    if (!this.loading()) {
      this._close.emit();
    }
  }

  protected save(): void {
    this._save.emit(this.comment);
  }
}
