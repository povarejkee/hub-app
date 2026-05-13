import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { TC2BSettingsOption } from '../../types/c2b.shared.types';
import { C2BSettingsOptionImports } from './imports/c2b-settings-option.imports';

@Component({
    selector: 'ng-c2b-settings-option',
    templateUrl: './c2b-settings-option.component.html',
    styleUrls: ['./c2b-settings-option.component.scss'],
    imports: C2BSettingsOptionImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class C2BSettingsOptionComponent {
  @Input() public option: TC2BSettingsOption = null;
  @Input() public defaultValue: string = 'merchant requested';

  public get formatType(): string {
    return this.option?.params.formatType;
  }
}
