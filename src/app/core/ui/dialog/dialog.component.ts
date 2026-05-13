import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';

import { DialogImports } from './imports/dialog.imports';

@Component({
  selector: 'ng-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss'],
  imports: DialogImports,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogComponent {
  protected primaryBtnName: InputSignal<string> = input('Save');
  protected secondaryBtnName: InputSignal<string> = input('Cancel');

  protected save: OutputEmitterRef<void> = output();
  protected close: OutputEmitterRef<void> = output();
}
