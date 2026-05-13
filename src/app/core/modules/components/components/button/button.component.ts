import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TButton, TIcon, TSize } from '@core/types/state.types';
import { ISimple } from '@noda-lib/utils/interfaces';

import { ButtonImports } from './imports/button.imports';

@Component({
  selector: 'ng-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ButtonImports,
})
export class ButtonComponent {
  @Input() public text: string = 'Fill in the text';
  @Input() public size: TSize = 'medium';
  @Input() public disabled: boolean = false;
  @Input() public icon: string = null;
  @Input() public iconType: TIcon = null;
  @Input() public type: TButton = 'button';
  @Input() public loading: boolean = false;
  @Input() public fullWidth: boolean = false;
  @Input() public locator: string = null;
  @Input() public appearance: 'raised' | 'stroke' = 'raised';

  @Output('action') private _action = new EventEmitter<void>();

  public get disabledBtn(): boolean {
    return this.disabled || this.loading;
  }

  public getClasses(): ISimple<boolean> {
    const { size, fullWidth, appearance } = this;

    return {
      [size]: true,
      [appearance]: true,
      'full-width': fullWidth,
    };
  }

  public action(): void {
    this._action.emit();
  }
}
