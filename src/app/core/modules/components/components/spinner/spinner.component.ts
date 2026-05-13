import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { SpinnerImports } from './imports/spinner.imports';

@Component({
    selector: 'ng-spinner',
    templateUrl: './spinner.component.html',
    imports: SpinnerImports,
    styleUrls: ['./spinner.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SpinnerComponent {
  @Input() public mode: 'default' | 'fixed' = 'default';
  @Input() public diameter: number | string = 90;
  @Input() public strokeWidth: number | string = 0;
}
