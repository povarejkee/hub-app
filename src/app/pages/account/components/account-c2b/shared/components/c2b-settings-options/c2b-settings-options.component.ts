import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { C2BSettingsOptionsPart } from '../../models/C2BSettingsOptionsPart.model';
import { C2BSettingsOptionsImports } from './imports/c2b-settings-options.imports';

@Component({
    selector: 'ng-c2b-settings-options',
    templateUrl: './c2b-settings-options.component.html',
    styleUrls: ['./c2b-settings-options.component.scss'],
    imports: C2BSettingsOptionsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class C2BSettingsOptionsComponent {
  @Input() public parts: C2BSettingsOptionsPart[] = null;
}
