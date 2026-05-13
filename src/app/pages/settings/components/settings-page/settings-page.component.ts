import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SettingsPageImports } from './imports/settings-page.imports';

@Component({
    selector: 'ng-settings-page',
    templateUrl: './settings-page.component.html',
    styleUrls: ['./settings-page.component.scss'],
    imports: SettingsPageImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsPageComponent {}
