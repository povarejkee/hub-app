import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IOption } from '@core/interfaces/IOption';
import { UntilDestroy } from '@ngneat/until-destroy';

import { NavTabsImports } from './imports/nav-tabs.imports';

@UntilDestroy()
@Component({
    selector: 'ng-nav-tabs',
    templateUrl: './nav-tabs.component.html',
    styleUrls: ['./nav-tabs.component.scss'],
    imports: NavTabsImports,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavTabsComponent {
  @Input({ required: true })
  public readonly options: IOption<['title', 'url']>[];
  @Input() public disabled: boolean = false;
}
