import {
  ChangeDetectionStrategy,
  Component,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
  signal,
  TemplateRef,
  WritableSignal,
} from '@angular/core';

import { HorizontalCardImports } from './imports';

@Component({
  selector: 'ng-horizontal-card',
  templateUrl: './horizontal-card.component.html',
  styleUrls: ['./horizontal-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: HorizontalCardImports,
})
export class HorizontalCardComponent {
  protected dropdownContent: InputSignal<TemplateRef<any>> = input();
  protected editable: InputSignal<boolean> = input(true);
  protected index: InputSignal<number> = input();
  protected icon: InputSignal<string> = input(null);

  protected readonly edit: OutputEmitterRef<number> = output();

  protected dropdownOpen: WritableSignal<boolean> = signal(false);

  protected onEditHandler(): void {
    this.edit.emit(this.index());
    this.dropdownOpen.set(false);
  }
}
