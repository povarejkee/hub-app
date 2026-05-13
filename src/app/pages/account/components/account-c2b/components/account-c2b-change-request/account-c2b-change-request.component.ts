import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { AccountC2BChangeRequestImports } from './imports/account-c2b-change-request.imports';

@Component({
    selector: 'ng-account-c2b-change-request',
    templateUrl: './account-c2b-change-request.component.html',
    styleUrls: ['./account-c2b-change-request.component.scss'],
    imports: AccountC2BChangeRequestImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountC2BChangeRequestComponent {
  @Input('disabled') public disabled: boolean = false;
  @Output('changeSettings') private _changeSettings = new EventEmitter<void>();

  public changeSettings(): void {
    this._changeSettings.emit();
  }
}
