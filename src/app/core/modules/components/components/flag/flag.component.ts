import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { FlagImports } from './imports/flag.imports';
import { TFlagSize, TFlagType } from './types/flag.types';

@Component({
    selector: 'ng-flag',
    templateUrl: './flag.component.html',
    styleUrls: ['./flag.component.scss'],
    imports: FlagImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FlagComponent {
  @Input() public country: string;
  @Input() public size: TFlagSize = 's';
  @Input() public type: TFlagType = 'circle';
}
