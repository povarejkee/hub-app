import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

import { ModalImports } from './imports/modal.imports';

@Component({
  selector: 'ng-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ModalImports,
})
export class ModalComponent {
  @Input('header') public header: string;
  @Input('disabled') public disabled: boolean = false;
  @Input('loading') public loading: boolean = false;
  @Input('hideActions') public hideActions: boolean = false;
  @Input('actionText') public actionText: string = 'Edit';
  @Input('actionsDirection') public actionsDirection: 'column' | 'row-reverse' | 'row' = 'column';

  @Output('close') private _close = new EventEmitter<void>();
  @Output('save') private _save = new EventEmitter<void>();

  @ContentChild('actionsRef') public actionsRef: any;
  // TODO сделать универсальную анимацию
  // @HostBinding('ANStyles') private ANStyles: unknown;

  public close(): void {
    if (!this.loading) {
      this._close.emit();
    }
  }

  public save(): void {
    this._save.emit();
  }
}
