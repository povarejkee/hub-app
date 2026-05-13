import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ICardsWhitelistingImportResponse } from '@store/modules/cards-whitelisting/interfaces/ICardsWhitelistingImportResponse';

import { CardsWhitelistingImportConfirmModalImports } from './imports/cards-whitelisting-import-confirm-modal.imports';

@Component({
  selector: 'ng-cards-whitelisting-import-confirm-modal',
  templateUrl: './cards-whitelisting-import-confirm-modal.component.html',
  styleUrls: ['./cards-whitelisting-import-confirm-modal.component.scss'],
  imports: CardsWhitelistingImportConfirmModalImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsWhitelistingImportConfirmModalComponent {
  @Input() public importResponse: ICardsWhitelistingImportResponse;
  @Input() public loading: boolean;

  @Output('close') private _close = new EventEmitter<void>();
  @Output('submit') private _submit = new EventEmitter<string>();

  public get headerTitle(): string {
    return `${this.importResponse.totalRowsCount} rows has been parsed but ${this.importResponse.parsingErrorsCount} issues found!`;
  }

  public close(): void {
    this._close.emit();
  }

  public submit(): void {
    this._submit.emit(this.importResponse.id);
  }
}
