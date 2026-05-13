import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { IconBtnImports } from './imports/icon-btn.imports';

@Component({
    selector: 'ng-icon-btn',
    templateUrl: './icon-btn.component.html',
    styleUrls: ['./icon-btn.component.scss'],
    imports: IconBtnImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconBtnComponent {
  @Input() public mode: 'default' | 'theme';
  @Input() public disabled: boolean = false;

  @Output() public action = new EventEmitter<void>();
}
