import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TStatus } from '@core/types/state.types';

import { C2BHeaderImports } from './imports/c2b-header.imports';

@Component({
    selector: 'ng-c2b-header',
    templateUrl: './c2b-header.component.html',
    styleUrls: ['./c2b-header.component.scss'],
    imports: C2BHeaderImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class C2BHeaderComponent {
  @Input() public header: string = 'Bank Account Settings';
  @Input() public description: string = null;
  @Input() public status: TStatus = null;
}
