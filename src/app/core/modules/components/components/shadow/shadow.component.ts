import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { ShadowImports } from './imports/shadow.imports';

@Component({
  selector: 'ng-shadow',
  templateUrl: './shadow.component.html',
  styleUrls: ['./shadow.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ShadowImports,
})
export class ShadowComponent {
  @Input('contentCenter') public contentCenter: boolean = true;
  @Input('disabled') public disabledClose: boolean = false;
  @Output('close') private _close: EventEmitter<void> = new EventEmitter<void>();

  public close(e: MouseEvent): void {
    const isCanClose: boolean = (e.target as HTMLElement).hasAttribute('data-close-element');
    if (isCanClose && !this.disabledClose) {
      this._close.emit();
    }
  }
}
