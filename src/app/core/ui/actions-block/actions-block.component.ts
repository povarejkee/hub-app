import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';

import { ActionsBlockComponentImports } from './imports/index';

@Component({
  selector: 'ng-actions-block',
  templateUrl: './actions-block.component.html',
  styleUrls: ['./actions-block.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: ActionsBlockComponentImports,
})
export class ActionsBlockComponent {
  protected isDisabled: InputSignal<boolean> = input(true);
  protected isDisabledSaveBtn: InputSignal<boolean> = input(false);
  protected loading: InputSignal<boolean> = input(false);

  protected readonly cancel: OutputEmitterRef<void> = output();
  protected readonly edit: OutputEmitterRef<void> = output();
  protected readonly save: OutputEmitterRef<void> = output();

  protected onCancelHandler(): void {
    this.cancel.emit();
  }

  protected onEditHandler(): void {
    this.edit.emit();
  }

  protected onSaveHandler(): void {
    this.save.emit();
  }
}
