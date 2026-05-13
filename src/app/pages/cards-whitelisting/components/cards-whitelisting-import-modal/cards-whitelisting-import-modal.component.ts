import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FileUpload } from '@core/ui/file/classes/FileUpload';

import { CardsWhitelistingImportModalImports } from './imports/cards-whitelisting-import-modal.imports';

@Component({
  selector: 'ng-cards-whitelisting-import-modal',
  templateUrl: './cards-whitelisting-import-modal.component.html',
  styleUrls: ['./cards-whitelisting-import-modal.component.scss'],
  imports: CardsWhitelistingImportModalImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsWhitelistingImportModalComponent {
  @Input() public loading: boolean = false;

  @Output('close') public _close = new EventEmitter<void>();
  @Output('submit') public _submit = new EventEmitter<FileUpload>();

  public fileUpload: FileUpload = null;

  public close(): void {
    this._close.emit();
  }

  public changeFile(file: FileUpload): void {
    this.fileUpload = file;
  }

  public submit(): void {
    this._submit.emit(this.fileUpload);
  }
}
